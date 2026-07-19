/* ============================================================
   data.js — single source of truth for all portfolio content
   ============================================================ */

const PORTFOLIO = {
  contact: {
    name: "Niranjan Raaj N S",
    title: "Senior Data Engineer",
    tagline: "Azure · Databricks · Snowflake",
    location: "Chennai, Tamil Nadu, India",
    phone: "+91 91599 37567",
    email: "niranjanraaj.n.s@gmail.com",
    linkedin: "https://www.linkedin.com/in/", // TODO: replace with full LinkedIn URL
  },

  summary:
    "Senior Data Engineer with 6 years architecting end-to-end data platforms on Azure, " +
    "Databricks, and Snowflake. Designed a LangGraph multi-agent pipeline resolving corporate " +
    "ownership relationships across 100K+ marine entities using Azure OpenAI — progressed from " +
    "POC to production in 6 weeks and recognised by senior leadership. Built 150+ KPI models " +
    "driving real-time vessel performance analytics across a 600+ ship global fleet, and " +
    "delivered a Kafka streaming platform with sub-second ingestion latency. Passionate about " +
    "lakehouse architecture, AI-augmented data workflows, and building pipelines that directly " +
    "unlock business decisions.",

  keyStats: [
    { value: "6+", label: "years experience" },
    { value: "100K+", label: "entities resolved" },
    { value: "150+", label: "KPI models" },
    { value: "600+", label: "vessel fleet" },
    { value: "99.9%", label: "pipeline reliability" },
  ],

  experience: [
    {
      id: "dxc",
      company: "DXC Technology",
      role: "Azure Data Engineer",
      period: "Jun 2020 – Jul 2023",
      location: "Chennai, India",
      projects: [
        {
          id: "nestle-esg",
          name: "Nestlé ESG Sustainability Platform",
          activityType: "Copy Data + Databricks",
          tech: ["Azure Data Factory", "Databricks", "Azure SQL", "SAP", "PySpark"],
          bullets: [
            "Led migration of ESG data from ServiceNow and SharePoint to Azure SQL Database, unlocking analytics for 50+ sustainability metrics across Nestlé's global operations.",
            "Built and maintained 70+ Azure Data Factory pipelines replicating high-volume transactional data with a 99.9% success rate through structured error handling and workflow optimisation.",
            "Developed PySpark-based Databricks notebooks to structure raw SAP data, reducing report generation time by 60% and eliminating downstream manual transformation steps.",
            "Optimised stored procedures and automated database scaling via SQL, improving data load performance by 70% during peak transaction hours with zero data loss.",
            "Designed end-to-end data pipelines for complex ESG transformations, collaborating with sustainability leads to translate regulatory requirements into scalable data models.",
          ],
        },
      ],
    },
    {
      id: "thinkpalm",
      company: "ThinkPalm Technologies",
      role: "Data Engineer",
      period: "Aug 2023 – Present",
      location: "Chennai, India",
      projects: [
        {
          id: "dg-portal",
          name: "DG Portal Automation",
          activityType: "Databricks Notebook",
          tech: ["Python", "PySpark", "Databricks", "Azure Data Factory", "Delta Lake"],
          bullets: [
            "Automated web scraping and compliance data collection using Python, cutting manual effort by 70% and eliminating late-entry fine risk for DG portal seafarer submissions.",
            "Built a scalable PySpark transformation pipeline to parse semi-structured inputs, apply validation rules, and load clean records into Delta Lake — replacing a brittle manual process.",
            "Engineered an automated Databricks alerting notebook that triggers targeted email notifications to business teams on pending DG portal entries, directly preventing compliance fines.",
          ],
        },
        {
          id: "vessel-scorecard",
          name: "Synergy Vessel Score Card",
          activityType: "Stored Procedure",
          tech: ["Snowflake", "Fivetran", "SQL Server", "SharePoint"],
          bullets: [
            "Designed 150+ KPI models in Snowflake using Streams, Tasks, Dynamic Tables, and Stored Procedures to assess performance across a 600+ vessel global fleet — powering executive dashboards and fleet benchmarking reports.",
            "Built robust ingestion pipelines via Fivetran syncing data from SQL Server and SharePoint into Snowflake, improving data availability and eliminating manual export workflows.",
          ],
        },
        {
          id: "vessel-bi",
          name: "Synergy Vessel BI Dashboards",
          activityType: "Streaming",
          tech: ["Kafka", "Databricks", "Delta Lake", "Snowflake"],
          bullets: [
            "Developed a Kafka streaming pipeline in Databricks parsing high-velocity vessel telemetry and persisting it as Delta tables, enabling sub-second data freshness for real-time BI dashboards.",
            "Designed 50+ reporting-layer tables and views with complex business logic, cutting ad-hoc data requests by 35% by aligning models directly with KPIs agreed with product owners.",
          ],
        },
        {
          id: "competitive-intel",
          name: "Synergy Competitive Intelligence",
          activityType: "AI Agent Pipeline",
          tech: ["LangGraph", "Azure OpenAI", "Databricks", "Selenium", "Streamlit"],
          bullets: [
            "Architected a LangGraph multi-agent pipeline on Databricks to resolve corporate ownership across 100K+ IHS marine entities — combining web search and Azure OpenAI for entity enrichment; progressed from POC to production in 6 weeks with senior leadership recognition.",
            "Built a large-scale Selenium scraper extracting world ship data across 137K+ IMO numbers and 14 endpoints, with session management, login-retry logic, and concurrency controls on Databricks — structured into Delta tables for analytical use.",
            "Developed a Streamlit application surfacing enriched vessel intelligence to the business development and strategy team, enabling self-serve competitive analysis and reducing ad-hoc data requests.",
          ],
        },
      ],
    },
  ],

  skills: [
    { category: "Languages", items: ["SQL", "Python", "PySpark", "Spark SQL"] },
    { category: "Platforms", items: ["Snowflake", "Azure Databricks", "Azure Data Factory", "Azure Blob Storage", "Azure SQL Database"] },
    { category: "Tools & ETL", items: ["Fivetran", "Kafka", "Selenium", "Streamlit", "Logic Apps"] },
    { category: "AI & Agents", items: ["LangGraph", "CrewAI", "Azure OpenAI", "UiPath"] },
    { category: "Data Formats", items: ["Delta Lake", "Parquet", "JSON", "Lakehouse (Medallion)"] },
    { category: "DevOps", items: ["Git", "CI/CD for data pipelines", "Databricks Repos"] },
  ],

  achievements: [
    {
      metric: "6 weeks",
      title: "LangGraph entity resolution",
      detail: "Architected and shipped a multi-agent AI pipeline resolving ownership across 100K+ marine companies — POC to production in 6 weeks; recognised by senior leadership.",
    },
    {
      metric: "70%",
      title: "Reduction in manual effort",
      detail: "Automated DG portal compliance workflows, eliminating late-entry fines and freeing analysts from repetitive data collection.",
    },
    {
      metric: "99.9%",
      title: "Pipeline reliability",
      detail: "Built 70+ ADF pipelines for Nestlé ESG data with structured retry and monitoring — sustained over 3 years with zero data loss incidents.",
    },
    {
      metric: "60%",
      title: "Faster report generation",
      detail: "Replaced manual SAP data transformation with PySpark notebooks on Databricks, cutting turnaround from hours to minutes.",
    },
    {
      metric: "35%",
      title: "Fewer ad-hoc requests",
      detail: "Aligned 50+ BI dashboard models with business KPIs, enabling self-serve analytics for vessel performance and competitive intelligence teams.",
    },
  ],

  projects: [
    {
      id: "sap-metadata",
      name: "SAP-to-Databricks Metadata Pipeline",
      table: "silver.projects.sap_metadata_pipeline",
      tech: ["ADF", "Delta Lake", "Python"],
      detail: "Metadata-driven ingestion using CSV-on-Blob watermark files for per-table orchestration and incremental load control.",
    },
    {
      id: "ihs-scraper",
      name: "IHS Maritime Scraper",
      table: "silver.projects.ihs_maritime_scraper",
      tech: ["Selenium", "PySpark", "Databricks"],
      detail: "High-scale scraper across 137K IMO numbers and 14 endpoints with session management, concurrency control, and structured Delta Lake output.",
    },
    {
      id: "scraper-gen",
      name: "Scraper-Gen (POC)",
      table: "silver.projects.scraper_gen",
      tech: ["React", "Vite", "Express", "Azure OpenAI"],
      detail: "Browser-based tool that records user interactions and generates production-ready Playwright scraper scripts via LLM code generation — reducing scraper build time from hours to minutes and enabling non-engineers to automate web data collection without writing code.",
    },
  ],

  education: {
    degree: "B.E. Computer Science and Engineering",
    institution: "Paavai Engineering College, Tamil Nadu",
    period: "2016 – 2020",
    gpa: "7.96 / 10",
  },
};
