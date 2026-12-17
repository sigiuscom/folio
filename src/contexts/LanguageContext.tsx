import { useEffect, useState, ReactNode } from 'react';

import { Language, LanguageContext } from './language-context';

const translations = {
  en: {
    // Hero
    'hero.title': 'Systems Engineer · Platform Architect · AI Infrastructure',
    'hero.subtitle': 'I design, build and operate cloud-native platforms, agent platforms and self-hosted AI inference',
    'hero.description': 'From Kubernetes and GitOps to AI agents and LLM serving',
    'hero.cta': 'Contact me',
    'hero.explore': 'Explore stack',
    'hero.scroll': 'Scroll to explore',

    // Skills
    'skills.title': 'Expertise',
    'skills.devops': 'DevOps & SRE',
    'skills.cloud': 'Cloud Architecture',
    'skills.kubernetes': 'Kubernetes & Containers',
    'skills.cicd': 'CI/CD & Automation',
    'skills.observability': 'Observability & Monitoring',
    'skills.security': 'Security & IAM',
    'skills.ai': 'AI / LLM Infrastructure',
    'skills.platform': 'Platform Engineering',
    'skills.agents': 'AI Agents & Agent Platforms',
    'skills.inference': 'Self-hosted LLM Inference',

    // Technologies
    'tech.title': 'Technologies',

    // AI agents & inference
    'agents.title': 'AI Agents & Inference',
    'agents.intro': 'Beyond the platform: the layer where agents and self-hosted models run.',
    'agents.platforms.title': 'Agent platforms',
    'agents.platforms.desc': 'Multi-harness environments where coding agents run in parallel with shared context.',
    'agents.platforms.1': 'Coding agent harnesses: Claude Code, Codex, Cursor, OpenCode, Pi-Bolt',
    'agents.platforms.2': 'MCP servers and tool integrations',
    'agents.platforms.3': 'Shared project memory and reusable agent skills',
    'agents.platforms.4': 'Orchestration with isolated worktrees and cheap worker models',
    'agents.platforms.5': 'Session trace capture, review and sharing',
    'agents.inference.title': 'LLM inference',
    'agents.inference.desc': 'Self-hosted OpenAI-compatible inference for chat models, embeddings and rerankers.',
    'agents.inference.1': 'vLLM serving on DGX Spark (GB10) and NVIDIA L40 GPU clusters',
    'agents.inference.2': 'Routing gateway with model fallback and access control',
    'agents.inference.3': 'Embedding and reranker services',
    'agents.inference.4': 'Capacity planning, GPU and thermal monitoring',
    'agents.inference.5': 'LLM observability and evaluation with Langfuse',
    'agents.platform.title': 'Platform for AI workloads',
    'agents.platform.desc': 'The Kubernetes foundation that keeps AI workloads reliable, secure and observable.',
    'agents.platform.1': 'AKS with Karpenter node autoscaling and rotation',
    'agents.platform.2': 'GitOps with ArgoCD, Helm, Kustomize, Terraform and Ansible',
    'agents.platform.3': 'Secrets with Infisical + External Secrets, OIDC with PocketID, mTLS with step-ca',
    'agents.platform.4': 'Observability with Prometheus, Grafana, Loki, Tempo and OpenTelemetry',
    'agents.platform.5': 'CI/CD on self-hosted ARC runners, Kaniko, Renovate, Trivy and Gatekeeper',

    // Services
    'services.title': 'How I can help',
    'services.1': 'Design cloud-native architectures',
    'services.2': 'Build and scale Kubernetes platforms',
    'services.3': 'Improve reliability, performance and security',
    'services.4': 'Automate infrastructure and CI/CD',
    'services.5': 'Design AI-ready systems',
    'services.6': 'Build agent platforms: harnesses, MCP servers, memory and skills',
    'services.7': 'Deploy self-hosted LLM inference and gateways',

    // Contact
    'contact.title': 'Contact',
    'contact.text': 'Open for consulting, architecture reviews and complex systems design',
    'contact.email': 'Get in touch',
    'contact.emailAddress': 'sagolubev@outlook.com',
    'contact.forAgents': 'For agents',
  },
  ru: {
    // Hero
    'hero.title': 'Системный инженер · Платформенный архитектор · AI-инфраструктура',
    'hero.subtitle': 'Проектирую, строю и сопровождаю cloud-native платформы, агентские платформы и self-hosted AI-инференс',
    'hero.description': 'От Kubernetes и GitOps до AI-агентов и обслуживания LLM',
    'hero.cta': 'Связаться со мной',
    'hero.explore': 'Смотреть стек',
    'hero.scroll': 'Листай вниз',

    // Skills
    'skills.title': 'Экспертиза',
    'skills.devops': 'DevOps и SRE',
    'skills.cloud': 'Облачная архитектура',
    'skills.kubernetes': 'Kubernetes и контейнеры',
    'skills.cicd': 'CI/CD и автоматизация',
    'skills.observability': 'Мониторинг и наблюдаемость',
    'skills.security': 'Безопасность и IAM',
    'skills.ai': 'AI / LLM инфраструктура',
    'skills.platform': 'Платформенная инженерия',
    'skills.agents': 'AI-агенты и агентские платформы',
    'skills.inference': 'Self-hosted LLM-инференс',

    // Technologies
    'tech.title': 'Технологии',

    // AI agents & inference
    'agents.title': 'AI-агенты и инференс',
    'agents.intro': 'Поверх платформы: слой, в котором работают агенты и self-hosted модели.',
    'agents.platforms.title': 'Агентские платформы',
    'agents.platforms.desc': 'Среды для нескольких агентских обвязок, где coding-агенты работают параллельно с общим контекстом.',
    'agents.platforms.1': 'Coding-агенты: Claude Code, Codex, Cursor, OpenCode, Pi-Bolt',
    'agents.platforms.2': 'MCP-серверы и интеграции инструментов',
    'agents.platforms.3': 'Общая память проекта и переиспользуемые навыки агентов',
    'agents.platforms.4': 'Оркестрация в изолированных worktree и дешёвые воркер-модели',
    'agents.platforms.5': 'Запись, ревью и публикация трасс сессий',
    'agents.inference.title': 'LLM-инференс',
    'agents.inference.desc': 'Self-hosted инференс с OpenAI-совместимым API для чат-моделей, эмбеддингов и реранкеров.',
    'agents.inference.1': 'vLLM на DGX Spark (GB10) и кластерах NVIDIA L40',
    'agents.inference.2': 'Шлюз маршрутизации с фолбэком моделей и контролем доступа',
    'agents.inference.3': 'Сервисы эмбеддингов и реранкеров',
    'agents.inference.4': 'Планирование ёмкости, мониторинг GPU и температур',
    'agents.inference.5': 'Наблюдаемость и оценка LLM через Langfuse',
    'agents.platform.title': 'Платформа для AI-нагрузок',
    'agents.platform.desc': 'Kubernetes-фундамент, который делает AI-нагрузки надёжными, безопасными и наблюдаемыми.',
    'agents.platform.1': 'AKS с автоскейлингом и ротацией узлов Karpenter',
    'agents.platform.2': 'GitOps на ArgoCD, Helm, Kustomize, Terraform и Ansible',
    'agents.platform.3': 'Секреты через Infisical + External Secrets, OIDC через PocketID, mTLS через step-ca',
    'agents.platform.4': 'Наблюдаемость на Prometheus, Grafana, Loki, Tempo и OpenTelemetry',
    'agents.platform.5': 'CI/CD на self-hosted ARC runners, Kaniko, Renovate, Trivy и Gatekeeper',

    // Services
    'services.title': 'Чем могу помочь',
    'services.1': 'Проектирование cloud-native архитектур',
    'services.2': 'Построение и масштабирование Kubernetes-платформ',
    'services.3': 'Повышение надёжности, производительности и безопасности',
    'services.4': 'Автоматизация инфраструктуры и CI/CD',
    'services.5': 'Проектирование AI-готовых систем',
    'services.6': 'Построение агентских платформ: обвязки, MCP-серверы, память и навыки',
    'services.7': 'Развёртывание self-hosted LLM-инференса и шлюзов',

    // Contact
    'contact.title': 'Контакты',
    'contact.text': 'Открыт к консалтингу, архитектурным ревью и проектированию сложных систем',
    'contact.email': 'Написать',
    'contact.emailAddress': 'sagolubev@outlook.com',
    'contact.forAgents': 'Для агентов',
  },
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
