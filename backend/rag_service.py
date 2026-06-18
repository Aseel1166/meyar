import json
import os

import chromadb
from openai import OpenAI

KNOWLEDGE_BASE_PATH = os.path.join(
    os.path.dirname(__file__), "knowledge_base", "GTPL_v04_EN_only.jsonl"
)
CHROMA_PATH = os.path.join(os.path.dirname(__file__), "chroma_db")
COLLECTION_NAME = "gtpl_v04_oai"   # new name — avoids collision with old sentence-transformer index
EMBED_MODEL = "text-embedding-3-small"


class RAGService:
    def __init__(self):
        self._oai: OpenAI | None = None
        self.chroma = chromadb.PersistentClient(path=CHROMA_PATH)
        self.collection = None

    def _client(self) -> OpenAI:
        if self._oai is None:
            self._oai = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
        return self._oai

    def _embed(self, texts: list[str]) -> list[list[float]]:
        resp = self._client().embeddings.create(model=EMBED_MODEL, input=texts)
        return [item.embedding for item in resp.data]

    def build_index(self) -> None:
        self.collection = self.chroma.get_or_create_collection(COLLECTION_NAME)

        if self.collection.count() > 0:
            print(f"[RAG] Index ready — {self.collection.count()} GTPL entries.")
            return

        print("[RAG] Building index from GTPL knowledge base…")

        if not os.path.exists(KNOWLEDGE_BASE_PATH):
            raise FileNotFoundError(f"Knowledge base not found: {KNOWLEDGE_BASE_PATH}")

        entries = []
        with open(KNOWLEDGE_BASE_PATH, "r", encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if line:
                    entries.append(json.loads(line))

        ids, documents, metadatas = [], [], []
        seen: set[str] = set()

        for entry in entries:
            eid = entry.get("id", "")
            if not eid or eid in seen:
                continue
            seen.add(eid)

            parts = []
            for msg in entry.get("messages", []):
                if msg["role"] == "assistant":
                    parts.append(msg["content"])
                    break
            reg  = entry.get("regulation_text_en", "").strip()
            impl = entry.get("implementing_text_en", "").strip()
            if reg:  parts.append(reg)
            if impl: parts.append(impl)

            doc = "\n\n".join(parts).strip()[:2000]
            if not doc:
                continue

            ids.append(eid)
            documents.append(doc)
            metadatas.append({
                "article_number": str(entry.get("article_number") or ""),
                "implementing_article_number": str(entry.get("implementing_article_number") or ""),
                "section":    entry.get("section")    or "",
                "pair_type":  entry.get("pair_type")  or "",
                "chapter":    entry.get("chapter")    or "",
            })

        # Embed in batches of 100
        batch = 100
        for i in range(0, len(ids), batch):
            b_ids  = ids[i:i+batch]
            b_docs = documents[i:i+batch]
            b_meta = metadatas[i:i+batch]
            b_emb  = self._embed(b_docs)
            self.collection.add(ids=b_ids, documents=b_docs,
                                embeddings=b_emb, metadatas=b_meta)

        print(f"[RAG] Indexed {len(ids)} GTPL entries.")

    def retrieve(self, query: str, n_results: int = 6) -> list[dict]:
        if self.collection is None:
            raise RuntimeError("Call build_index() first.")

        q_emb = self._embed([query])[0]
        results = self.collection.query(
            query_embeddings=[q_emb],
            n_results=min(n_results, self.collection.count()),
            include=["documents", "metadatas"],
        )

        refs = []
        for doc, meta in zip(results["documents"][0], results["metadatas"][0]):
            art = meta.get("article_number", "")
            sec = meta.get("section", "")
            refs.append({
                "text":           doc,
                "article_number": art,
                "section":        sec,
                "label": f"GTPL Article {art}" + (f" — {sec}" if sec else ""),
            })
        return refs
