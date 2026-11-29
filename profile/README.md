# Hi, I'm Karamjot 👋

AI Research Scientist · Model Optimization & Inference Engineering · Singapore 🇸🇬

I build the model training, quantization and tuning frameworks behind automotive AI on Renesas Electronics' HPC AI R&D team — CNNs, ViTs and LLMs alike. Before that, four years shipping computer vision to the edge as a Senior ML Engineer at OmniVision Technologies. MTech in Intelligent Systems, NUS.

Off the clock I write **chaptered guides to the models, hardware and engineering behind modern AI** — 20 guides and 535 chapters so far, all free at **[karam-nus.github.io](https://karam-nus.github.io/)**.

![Python](https://img.shields.io/badge/Python-111111?style=flat-square&logo=python&logoColor=white)
![PyTorch](https://img.shields.io/badge/PyTorch-111111?style=flat-square&logo=pytorch&logoColor=white)
![CUDA](https://img.shields.io/badge/CUDA-111111?style=flat-square&logo=nvidia&logoColor=white)
![TensorRT](https://img.shields.io/badge/TensorRT-111111?style=flat-square&logo=nvidia&logoColor=white)
![ONNX](https://img.shields.io/badge/ONNX-111111?style=flat-square&logo=onnx&logoColor=white)
![Hugging Face](https://img.shields.io/badge/Hugging_Face-111111?style=flat-square&logo=huggingface&logoColor=white)
![Quantization](https://img.shields.io/badge/Quantization-111111?style=flat-square)

## Start Here

- 🗺️ **[Pathways](https://karam-nus.github.io/#pathways)** — new: a 3D map of seven learning routes through every guide. Pick a goal, follow the line
- 🧠 **[Language Modelling](https://karam-nus.github.io/language-modelling/)** (42 chapters) — transformers end to end: attention, training, quantization, serving
- 🔢 **[Quantization](https://karam-nus.github.io/quantization/)** (55) — the affine map to the accelerator: PTQ, QAT, GPTQ, AWQ, FP4, GGUF and kernels
- 🪶 **[Model Optimization](https://karam-nus.github.io/model-optimization/)** (26) — ninety-nine ways to make a network smaller, faster and cheaper
- 🎯 **[Object Detection](https://karam-nus.github.io/object-detection/)** (62) — IoU to YOLO26: assignment, losses, DETRs, open-vocabulary, edge deployment
- 🧵 **[Vectorization](https://karam-nus.github.io/vectorization/)** (32) — one lane to ten thousand: SIMD, batching, vmap, GPUs and matrix engines
- 💎 **[Chips](https://karam-nus.github.io/chips/)** (43) — from sand to supercomputers: the silicon behind every optimization decision

## The Knowledge Base

### Models & Learning
- 🧠 **[Language Modelling](https://karam-nus.github.io/language-modelling/)** — transformers end to end, from tokens to serving
- 🦙 **[Models](https://karam-nus.github.io/models/)** — architecture deep-dives across generations: Qwen, Llama, Gemma, ViT and more
- 🔥 **[PyTorch Essentials](https://karam-nus.github.io/pytorch-essentials/)** — tensors to multi-GPU; code-first, minimal prose
- 📈 **[Machine Learning](https://karam-nus.github.io/machine-learning/)** — statistical learning, ISLP-style: regression to trees, SVMs and deep nets
- 📐 **[Mathematics](https://karam-nus.github.io/math/)** — Kreyszig in one-page chapters, plus the math behind modern AI
- 🧪 **[Evals](https://karam-nus.github.io/evals/)** — the math, datasets and caveats behind the major LLM/VLM benchmarks
- 📏 **[Metrics](https://karam-nus.github.io/metrics/)** — 58 metrics: pick the right one, know where it breaks

### Optimization & Inference
- 🔢 **[Quantization](https://karam-nus.github.io/quantization/)** — PTQ, QAT, GPTQ, AWQ, SmoothQuant, rotations, GGUF, and how a quantized matmul runs
- 🪶 **[Model Optimization](https://karam-nus.github.io/model-optimization/)** — the table of 99 techniques, from number formats to NPUs
- 🚀 **[Inference](https://karam-nus.github.io/inference/)** — quantized model to production: engines, runtimes, compilers, serving

### Hardware & Systems
- 💎 **[Chips](https://karam-nus.github.io/chips/)** — transistors to TPUs, memory walls to the foundry
- 🟩 **[NVIDIA](https://karam-nus.github.io/nvidia/)** — GPUs, CUDA, interconnects, data centers and the price of a token
- 🧵 **[Vectorization](https://karam-nus.github.io/vectorization/)** — thinking in lanes, from NumPy to tensor cores

### Vision
- 👁️ **[Vision](https://karam-nus.github.io/vision/)** — pixels to predictions: tasks, architectures, optimization, deployment
- 🎯 **[Object Detection](https://karam-nus.github.io/object-detection/)** — every detector family and every YOLO, with hands-on labs

### Software & Agents
- 🏗️ **[Software Engineering](https://karam-nus.github.io/software/)** — scripts to production: engineering practice for ML practitioners
- 🧩 **[Design Patterns](https://karam-nus.github.io/design-patterns/)** — GoF to agentic AI, for Python, ML and production systems
- 🐍 **[Programming](https://karam-nus.github.io/programming/)** — bytecode to dynamic programming: Python internals, metaprogramming, algorithms
- 📋 **[Code](https://karam-nus.github.io/code/)** — a package-by-package ML coding reference, copy-paste ready
- 🤖 **[Agents](https://karam-nus.github.io/agents/)** — zero to agent developer: tools, memory, planning, multi-agent systems

### Being written
- 🏋️ **[training](https://github.com/karam-nus/training)** — training pipelines, recipes and scaling
- 🤗 **[huggingface](https://github.com/karam-nus/huggingface)** — the Hub, Transformers, Datasets and the HF toolchain
- ⚛️ **[jax-essentials](https://github.com/karam-nus/jax-essentials)** — JAX, XLA and functional numerical computing
- 🔌 **[networking](https://github.com/karam-nus/networking)** — static IPs, multi-GPU fabrics, a DGX Spark QSFP link
- 🕰️ **[timeline](https://github.com/karam-nus/timeline)** — a definitive AI timeline, just started
- 📚 **[books](https://github.com/karam-nus/books)** — just started

## Tools & Experiments

- 📊 **[weight-analysis](https://github.com/karam-nus/weight-analysis)** — per-channel weight distributions and histograms for models with quantization trouble
- 🧰 **[toolkit](https://github.com/karam-nus/toolkit)** — quick model evaluation and visualization tools
- 💻 **[setup](https://github.com/karam-nus/setup)** — a new macOS or Ubuntu machine, documented once so it never has to be figured out twice
- 🖥️ **[specs](https://github.com/karam-nus/specs)** — a visual log of Mac performance and hardware, through years of screenshots
- 📉 **Stock Notes** — a local, personal stock tracker: your watchlist, your notes, your layout (coming soon)

## Earlier Work

- 🚗 **[Road-Entities-Classifier](https://github.com/karam-nus/Road-Entities-Classifier)** — a CNN with progressive resizing that tells bikes, buses, cars and pedestrians apart
- 👟 **[Shoe Me The Price](https://github.com/karam-nus/ISA-IPA-2019-10-07-IS01FT-GRP-Kickers-Shoe_Me_The_Price)** — NUS team project: an intelligent software agent that scrapes footwear sites for price comparisons

## Timeline

**2026**
- **Nov** — 📐 Mathematics · 🗺️ Pathways, a 3D map of routes through the guides
- **Oct** — 🎯 Object Detection
- **Jul** — 🧵 Vectorization · 🪶 Model Optimization · 🐍 Programming · 🏋️ Training and 🔌 Networking begun
- **Jun** — 🤗 HuggingFace and ⚛️ JAX Essentials begun
- **May** — 👁️ Vision · 🧩 Design Patterns · 📋 Code · the guides get a home at [karam-nus.github.io](https://karam-nus.github.io/)
- **Apr** — nine guides started in eight days: Language Modelling, Quantization, Chips, Software Engineering, PyTorch Essentials, Machine Learning, Evals, Metrics, NVIDIA · 📊 weight-analysis
- **Mar** — 🚀 Inference, the first guide · 🤖 Agents · 🦙 Models

**2025** — 🧰 toolkit · 🖥️ specs · 💻 setup

**2020** — 🚗 Road-Entities-Classifier

**2019** — 👟 Shoe Me The Price, at NUS

## Connect

[![Website](https://img.shields.io/badge/karam--nus.github.io-111111?style=flat-square&logo=githubpages&logoColor=white)](https://karam-nus.github.io/)
[![Hugging Face](https://img.shields.io/badge/karamjotsingh-111111?style=flat-square&logo=huggingface&logoColor=white)](https://huggingface.co/karamjotsingh)
[![LinkedIn](https://img.shields.io/badge/karamjotsinghmalik-111111?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/karamjotsinghmalik/)

<sub>Let's learn!</sub>
