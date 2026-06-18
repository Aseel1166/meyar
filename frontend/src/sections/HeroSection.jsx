import Button from "../components/Button";
import { Upload, Sparkles } from "lucide-react";

export default function HeroSection() {
  const scrollToUpload = () => {
    document.getElementById("upload")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="hero">
      <span className="pill">
        <Sparkles size={14} strokeWidth={2.5} />
        Powered by Saudi Legal Foundation models · RAG over 6 regulations
      </span>

      <h1>
        Contract Intelligence,
        <br />
        <span className="grad sub-head">
          for Saudi Compliance.
        </span>
      </h1>

      <p className="lead">
        Analyze contracts against Saudi requirements, uncover risk,
        and receive actionable recommendations in seconds.
      </p>

      <div className="hero-cta">
        <Button variant="primary" onClick={scrollToUpload}>
          <Upload size={16} />
          Upload Contract
        </Button>
      </div>
    </section>
  );
}