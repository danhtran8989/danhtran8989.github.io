---
title: Curriculum vitae
lede: Medicine, machine learning, and the work in between.

panel:
  eyebrow: Curriculum vitae
  name: Tran Pham Cong Danh
  altName: Cong-Danh Pham Tran
  role: AI Engineer · M.D., M.Eng.
  contact:
    - text: danhtran2mind@gmail.com
      href: mailto:danhtran2mind@gmail.com
    - text: danhtran2mind.github.io
      href: https://danhtran2mind.github.io
    - text: github.com/danhtran2mind
      href: https://github.com/danhtran2mind
  interests:
    eyebrow: Areas of interest
    items:
      - Natural language processing
      - Computer vision
      - Speech & audio
      - MLOps & local inference
      - Healthcare AI
  languages:
    eyebrow: Languages
    items:
      - "Vietnamese · Native"
      - "English · Professional"
  downloadLabel: Download full CV

main:
  eyebrow: Education, experience, and the tools I use
  sections:
    - heading: Profile
      insight: The through-line is simple — build systems where a wrong answer has a real cost, then make them fast, private, and explainable enough to trust.

    - heading: Experience
      entries:
        - title: AI Engineer
          meta: Confidential Company
          dates: Nov 2026 — Present
          bullets:
            - In challenging production environments.

        - title: AI Engineer
          meta: OSAS Joint Stock Company · via AI MED Technology Co., Ltd.
          dates: Dec 2025 — Nov 2026
          bullets:
            - Primary AI engineer responsible for the core AI features of an intelligent chatbot product, from architecture decisions to production hardening.
            - Led the design and implementation of ASR, TTS, RAG, and local LLM optimisation, balancing quality against latency and hardware limits.
            - Built a hospital chatbot with multi-document retrieval and exact page-level citations so answers can be checked against the source.
            - Developed multi-level financial report chat with automated dashboard generation, turning structured numbers into a conversation a non-specialist can follow.
            - Ran R&D on multimodal triage, detecting common skin conditions from uploaded images and routing uncertain cases toward human review.
            - "Set the evaluation habit for the team: retrieval precision, citation coverage, and failure cases before any demo is called finished."

        - title: AI-Driven Marketing Supporter
          meta: Karuna Veggie Restaurant
          dates: Apr 2025 — May 2025
          bullets:
            - Used AI-assisted content and campaign analysis to grow brand visibility and customer engagement for a small hospitality business.
            - Turned raw customer feedback into a repeatable content calendar, showing how lightweight AI tooling can support teams without a data function.

        - title: Web Developer
          meta: Dr. Nhung Dental Clinic
          dates: Jan 2021 — Dec 2021
          bullets:
            - Architected a PHP–MySQL internal portal for patient records and revenue tracking, replacing scattered spreadsheets with one source of truth.
            - Built a responsive interface with a jQuery image gallery and optimised database queries for slower clinic hardware.
            - "Learned the operational lesson that still guides my AI work: adoption depends on workflow fit, not model sophistication."

    - heading: Education
      entries:
        - title: Master of Engineering in Computer Science
          meta: Ho Chi Minh City University of Technology — Vietnam National University Ho Chi Minh City
          dates: 2022 — 2024
          bullets:
            - "GPA 8.08 / 10 · Thesis: classification of blood pressure for patients treated at home."
            - Focused on machine learning systems, retrieval, and speech processing; the thesis connected clinical measurement with a deployable model.
        - title: Doctor of Medicine in General Medicine
          meta: University of Health Sciences — Vietnam National University Ho Chi Minh City
          dates: 2014 — 2020
          bullets:
            - Six-year medical degree, the foundation for the healthcare side of my AI work.
            - Clinical rotations built the habit of reading context, not just symptoms — the same habit I bring to data and model evaluation.

    - heading: Technical skills
      entries:
        - title: Programming
          meta: Python, JavaScript, PHP, C++
        - title: AI frameworks
          meta: PyTorch, TensorFlow, Keras, scikit-learn, Ollama, ONNX
        - title: Data & pipelines
          meta: SQL, NoSQL, Spark, Kafka, Jupyter, Airflow, DuckDB, MinIO
        - title: Python tooling
          meta: OpenCV, NumPy, Pandas, Matplotlib, Gradio, Streamlit, LangChain
        - title: Systems
          meta: Git, Linux, Docker, REST APIs, Selenium
        - title: Web
          meta: HTML, CSS, Flask, FastAPI, Bootstrap

    - heading: Selected projects
      insight: Each project started with a concrete workflow problem, not a model looking for a dataset. The public repositories keep the data processing, training, and demo code together so the work can be reproduced.
      entries:
        - title: Vietnamese Health Chat LoRA
          href: https://github.com/danhtran2mind/Vietnamese-Health-Chat-LoRA
          meta: LoRA fine-tuning · Vietnamese medical question answering · citations
        - title: BTCUSDT ML ETL Pipeline
          href: https://github.com/danhtran2mind/BTCUSDT-ML-ETL-Pipeline
          meta: Airflow · MinIO · Spark · DuckDB · LSTM forecasting
        - title: Anime Super Resolution
          href: https://github.com/danhtran2mind/Anime-Super-Resolution
          meta: Real-ESRGAN fine-tune on 27,052 anime frames · Gradio demo
        - title: SlimFace
          href: https://github.com/danhtran2mind/SlimFace
          meta: Transfer learning face recognition for edge devices
        - title: Vietnamese F5-TTS
          href: https://github.com/danhtran2mind/Vi-F5-TTS
          meta: Vietnamese text-to-speech fine-tune on vin100h
        - title: Vietnamese Whisper Tiny
          href: https://github.com/danhtran2mind/Vi-Whisper-Tiny-finetuning
          meta: Real-time Vietnamese ASR, local deployment
        - title: Vietnamese Nutrition GPT-2
          href: https://github.com/danhtran2mind
          meta: GPT-2 fine-tune on a Vietnamese nutrition textbook · Gradio app and Python API
        - title: English–Vietnamese Translation
          href: https://github.com/danhtran2mind
          meta: Transformer translation model built from scratch in TensorFlow · Gradio demo

    - heading: Certificates & training
      text:
        - "61 course certificates and skill badges across DataCamp, Kaggle, Microsoft Learn, OpenCV, Cognitive Class, Cisco NetAcad, Anthropic, AWS Skill Builder, and freeCodeCamp — with 20 public AI and data projects on GitHub."
        - "The assessed badges are kept separate from completion certificates: one list proves recall, the other proves follow-through. The projects are where the two meet."
      next:
        label: Looking for the short version?
        linkLabel: View resume
        href: /resume

    - heading: Writing & community
      text:
        - "I keep a small public notebook on Python tooling, encryption habits, documentation, and the practical parts of machine learning. The aim is not volume; it is to leave a trail that a future collaborator — or a future me — can follow."
        - "Recent notes cover encrypted snippets, directory-tree scripts, GitHub setup with git-crypt, README templates, and small Streamlit interfaces over scikit-learn models."
---

AI engineer with a Doctor of Medicine and a Master of Engineering in Computer Science, both from Vietnam National University Ho Chi Minh City. I build retrieval-augmented assistants, speech pipelines, and vision models for Vietnamese healthcare and document-heavy workflows.

My work sits close to production: citation accuracy, latency, data privacy, and models that run on local hardware when the data cannot leave the building. I care less about a benchmark headline and more about whether a clinician, operator, or student can use the system on a normal Tuesday.

The medical training is not a detour. It is the reason I ask what happens when the model is wrong, who is accountable for the answer, and which parts of a workflow should never be automated. The engineering training is what lets me ship the fix.
