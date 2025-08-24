import { motion } from "framer-motion";

const programming: string[] = ["Python", "TypeScript", "C++", "Bash"];
const security: string[] = [
  "AWS Security",
  "Semgrep",
  "Checkov",
  "Prowler",
  "Trivy",
  "Bandit",
  "Burp Suite",
  "Kali Linux",
  "SAST/DAST",
  "Secrets Detection",
];
const cloud: string[] = ["AWS", "Terraform", "IAM", "Security Hub", "GuardDuty", "KMS"];
const tools: string[] = ["GitHub Actions", "Git", "JIRA", "MySQL"];
const standards: string[] = ["OWASP Top 10", "CWE", "CIS Benchmarks"];

export default function SkillsSection() {
  return (
    <section className="py-16 px-6 bg-background" id="skills">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-10">Skills</h2>
        <div className="grid md:grid-cols-2 gap-10">
          <SkillGroup title="Programming Languages" items={programming} />
          <SkillGroup title="Security Tools" items={security} />
          <SkillGroup title="Cloud & Infrastructure" items={cloud} />
          <SkillGroup title="DevOps & Tools" items={tools} />
          <SkillGroup title="Standards & Frameworks" items={standards} />
        </div>
      </div>
    </section>
  );
}

function SkillGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <motion.div
      className="p-6 rounded-2xl bg-card shadow-soft"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <h3 className="text-xl font-semibold mb-4">{title}</h3>
      <ul className="list-disc list-inside space-y-1 text-muted">
        {items.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </motion.div>
  );
}