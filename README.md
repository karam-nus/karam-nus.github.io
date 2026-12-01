<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:000000,100:000000&height=180&section=header&text=Karamjot%20Singh&fontSize=48&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=AI+Research+Scientist+%C2%B7+Model+Optimization+%C2%B7+NUS+Singapore&descSize=15&descAlignY=62&descColor=555555" width="100%" />

[![Typing SVG](https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=500&size=18&duration=2800&pause=900&color=FFFFFF&center=true&vCenter=true&width=700&height=45&lines=Quantization+%C2%B7+AWQ+%C2%B7+GPTQ+%C2%B7+SmoothQuant;HPC+Inference+%C2%B7+vLLM+%C2%B7+TensorRT-LLM;LLM+Architecture+%C2%B7+Agents+%C2%B7+Evals;Model+Optimization+Researcher+%40+NUS)](https://git.io/typing-svg)

</div>

---

AI Research Scientist · Model Optimization · **NUS Singapore** · [HuggingFace → karamjotsingh](https://huggingface.co/karamjotsingh)

Karamjot Singh · GitHub: **divine-benevolence** (previously karam-nus)

<div align="center">

[![Interactive Knowledge Base](https://img.shields.io/badge/Interactive_Knowledge_Base-Open-ffffff?style=for-the-badge&labelColor=111111&color=222222)](https://divine-benevolence.github.io/)

</div>

---

## Knowledge Base

<details>
<summary><kbd>LANGUAGE MODELLING</kbd> &nbsp;·&nbsp; 41 chapters &nbsp;<a href="https://divine-benevolence.github.io/language-modelling/">↗</a></summary>
<br>

Transformers end to end — attention, training, quantization, serving

**Foundations**

`01` [Introduction to Language Modelling](https://divine-benevolence.github.io/language-modelling/01_introduction) · text → tokens → tensors → predictions  
`02` [Embeddings & Representations](https://divine-benevolence.github.io/language-modelling/02_embeddings) · dense vectors, RoPE, ALiBi, geometry of meaning  
`03` [The Transformer](https://divine-benevolence.github.io/language-modelling/03_the_transformer) · complete architecture walkthrough with tensor shapes  
`04` [Attention — SDPA & Multi-Head](https://divine-benevolence.github.io/language-modelling/04_attention_sdpa_and_mha) · Q/K/V math, causal masking, Flash Attention

**Attention & Architecture**

`05` [Attention Variants — GQA, MQA & MLA](https://divine-benevolence.github.io/language-modelling/05_attention_gqa_mqa_mla) · KV bottleneck, sliding window, tensor shape comparisons  
`06` [Decoder-Only Models](https://divine-benevolence.github.io/language-modelling/06_decoder_only_models) · GPT family, LLaMA architecture, open-source landscape  
`07` [Encoder & Seq2Seq Models](https://divine-benevolence.github.io/language-modelling/07_encoder_and_seq2seq_models) · BERT, T5, BART — encoder vs decoder vs encoder-decoder  
`08` [Multimodal Models](https://divine-benevolence.github.io/language-modelling/08_multimodal_models) · ViT, Whisper, modality fusion, image-to-token pipelines

**Training**

`09` [Data for LLMs & VLMs](https://divine-benevolence.github.io/language-modelling/09_data_for_llms) · pre-training, SFT, RLHF, RL data formats & tensor shapes  
`10` [Pre-Training at Scale](https://divine-benevolence.github.io/language-modelling/10_pretraining_at_scale) · data curation, training objectives, loss curves  
`11` [Optimizers & Loss Functions](https://divine-benevolence.github.io/language-modelling/11_optimizers_and_loss_functions) · AdamW, Adam-mini, Muon, SOAP, DPO loss  
`12` [Mid-Training & Continued Pre-Training](https://divine-benevolence.github.io/language-modelling/12_mid_training) · long-context extension, domain adaptation, annealing  
`13` [Fine-Tuning & Adaptation](https://divine-benevolence.github.io/language-modelling/13_finetuning_and_adaptation) · SFT, LoRA, QLoRA  
`14` [PEFT: LoRA, QLoRA & Variants](https://divine-benevolence.github.io/language-modelling/14_peft_lora_and_variants) · rank decomposition math, DoRA, rsLoRA, VeRA  
`15` [Alignment — RLHF & Beyond](https://divine-benevolence.github.io/language-modelling/15_alignment_rlhf_and_beyond) · reward models, PPO, DPO, Constitutional AI

**Inference & Generation**

`16` [Inference & Sampling Strategies](https://divine-benevolence.github.io/language-modelling/16_inference_and_sampling) · temperature, top-k/p, speculative decoding, structured output  
`17` [KV-Cache — Mechanics & Memory](https://divine-benevolence.github.io/language-modelling/17_kv_cache_mechanics) · tensor shapes through generation, memory calculations  
`18` [KV-Cache — Optimization Strategies](https://divine-benevolence.github.io/language-modelling/18_kv_cache_optimization) · PagedAttention, continuous batching, KV quantization

**Quantization**

`19` [Data Types & Numerical Precision](https://divine-benevolence.github.io/language-modelling/19_data_types_and_precision) · FP32→FP4 bit layouts, BF16 vs FP16  
`20` [Quantization Fundamentals](https://divine-benevolence.github.io/language-modelling/20_quantization_fundamentals) · affine math, calibration, weight-only vs W+A  
`21` [Quantization Techniques — Full Landscape](https://divine-benevolence.github.io/language-modelling/21_quantization_techniques) · GPTQ, AWQ, SmoothQuant, KIVI, BitNet  
`22` [Quantization Benchmarks & Selection](https://divine-benevolence.github.io/language-modelling/22_quantization_benchmarks) · perplexity vs bits, throughput benchmarks, GGUF guide  
`23` [Knowledge Distillation & QAD](https://divine-benevolence.github.io/language-modelling/23_knowledge_distillation) · feature distillation, fake quantization with STE

**Hardware & Kernels**

`24` [GPU Architecture for ML](https://divine-benevolence.github.io/language-modelling/24_gpu_architecture) · SMs, Tensor Cores, roofline model, A100/H100/B200  
`25` [CUDA & Kernel Development](https://divine-benevolence.github.io/language-modelling/25_cuda_and_kernel_development) · Triton kernels, Flash Attention design, fused ops  
`26` [Distributed Training](https://divine-benevolence.github.io/language-modelling/26_distributed_training) · DDP, FSDP, DeepSpeed ZeRO, 3D parallelism  
`27` [ASICs & Specialized Accelerators](https://divine-benevolence.github.io/language-modelling/27_asics_and_accelerators) · TPUs, Groq, Trainium, Apple Silicon

**Ecosystem & Tooling**

`28` [The Hugging Face Ecosystem](https://divine-benevolence.github.io/language-modelling/28_huggingface_ecosystem) · Hub, Spaces, datasets, tokenizers  
`29` [Transformers Library Deep Dive](https://divine-benevolence.github.io/language-modelling/29_transformers_library) · AutoModel, Trainer, Pipeline internals  
`30` [Evaluation & Benchmarks](https://divine-benevolence.github.io/language-modelling/30_evaluation_and_benchmarks) · MMLU, HumanEval, lm-eval-harness  
`31` [Serving & Deployment](https://divine-benevolence.github.io/language-modelling/31_serving_and_deployment) · vLLM, TGI, TensorRT-LLM, Ollama

**Advanced Topics**

`32` [Scaling Laws & Emergent Abilities](https://divine-benevolence.github.io/language-modelling/32_scaling_laws) · Kaplan, Chinchilla, emergence debate  
`33` [Mixture of Experts](https://divine-benevolence.github.io/language-modelling/33_mixture_of_experts) · sparse routing, Mixtral, DeepSeek-MoE  
`34` [SSMs & Beyond Transformers](https://divine-benevolence.github.io/language-modelling/34_ssms_and_alternatives) · Mamba, RWKV, Jamba  
`35` [Reasoning Models](https://divine-benevolence.github.io/language-modelling/35_reasoning_models) · chain-of-thought, o1-style, test-time compute scaling  
`36` [Retrieval-Augmented Generation](https://divine-benevolence.github.io/language-modelling/36_rag) · RAG pipeline, embedding models, vector databases  
`37` [Agents & Tool Use](https://divine-benevolence.github.io/language-modelling/37_agents_and_tool_use) · function calling, coding agents, MCP protocol  
`38` [The Frontier](https://divine-benevolence.github.io/language-modelling/38_frontier) · long context, world models, safety, interpretability

**Appendices**

`A` [History of Language Modelling](https://divine-benevolence.github.io/language-modelling/appendix_a_history) · Shannon → GPT-4 — every milestone and breakthrough  
`B` [Tokenization Deep Dive](https://divine-benevolence.github.io/language-modelling/appendix_b_tokenization) · BPE, WordPiece, SentencePiece, training from scratch  
`C` [HuggingFace Config Reference](https://divine-benevolence.github.io/language-modelling/appendix_c_model_config) · every config.json parameter explained

</details>

---

<details>
<summary><kbd>VISION</kbd> &nbsp;·&nbsp; 46 chapters &nbsp;<a href="https://divine-benevolence.github.io/vision/">↗</a></summary>
<br>

Pixels to predictions — CV tasks, architectures, optimization, deployment

**Overview & Foundations**

`00` [Grand Overview](https://divine-benevolence.github.io/vision/00_grand_overview) · full CV landscape — tasks, history, benchmarks  
`01` [Image Fundamentals](https://divine-benevolence.github.io/vision/01_image_fundamentals) · images as tensors [B,C,H,W], color spaces, preprocessing

**Use Cases**

`02` [Image Classification](https://divine-benevolence.github.io/vision/02_image_classification) · softmax, zero-shot, ImageNet  
`03` [Object Detection](https://divine-benevolence.github.io/vision/03_object_detection) · two-stage vs one-stage, NMS deep dive, mAP  
`04` [Semantic Segmentation](https://divine-benevolence.github.io/vision/04_semantic_segmentation) · encoder-decoder, dilated convolutions, mIoU  
`05` [Instance Segmentation](https://divine-benevolence.github.io/vision/05_instance_segmentation) · Mask R-CNN, SAM, query-based methods  
`06` [Object Tracking](https://divine-benevolence.github.io/vision/06_object_tracking) · Kalman filter, Hungarian algorithm, SORT → ByteTrack  
`07` [Pose Estimation](https://divine-benevolence.github.io/vision/07_pose_estimation) · keypoints, heatmaps, PAF, top-down vs bottom-up  
`08` [Face Recognition](https://divine-benevolence.github.io/vision/08_face_recognition) · detection, alignment, ArcFace/CosFace/SphereFace  
`09` [Depth Estimation](https://divine-benevolence.github.io/vision/09_depth_estimation) · stereo, monocular depth, LiDAR fusion  
`10` [Optical Flow](https://divine-benevolence.github.io/vision/10_optical_flow) · Lucas-Kanade, FlowNet, RAFT  
`11` [Video Understanding](https://divine-benevolence.github.io/vision/11_video_understanding) · action recognition, 3D conv, temporal transformers  
`12` [3D Vision](https://divine-benevolence.github.io/vision/12_3d_vision) · point clouds, NeRF, 3D Gaussian splatting, SLAM  
`13` [Anomaly Detection](https://divine-benevolence.github.io/vision/13_anomaly_detection) · one-class learning, PatchCore, reconstruction-based  
`14` [OCR & Document Understanding](https://divine-benevolence.github.io/vision/14_ocr_and_document_understanding) · CRNN+CTC, end-to-end OCR, LayoutLM  
`15` [Medical Imaging](https://divine-benevolence.github.io/vision/15_medical_imaging) · segmentation, classification, domain challenges, MedSAM  
`16` [Multimodal Vision Tasks](https://divine-benevolence.github.io/vision/16_multimodal_vision_tasks) · VQA, captioning, visual grounding, text-to-image

**Architectures**

`17` [CNN Fundamentals](https://divine-benevolence.github.io/vision/17_cnn_fundamentals) · convolution math, receptive fields, depthwise convs  
`18` [Classification Architectures](https://divine-benevolence.github.io/vision/18_classification_architectures) · ResNet, MobileNet, EfficientNet, ViT, Swin, ConvNeXt  
`19` [Detection Architectures](https://divine-benevolence.github.io/vision/19_detection_architectures) · YOLO v1→v11, Faster R-CNN, DETR, RT-DETR  
`20` [Segmentation Architectures](https://divine-benevolence.github.io/vision/20_segmentation_architectures) · FCN, U-Net, DeepLab v3+, Mask2Former, SAM  
`21` [Pose Architectures](https://divine-benevolence.github.io/vision/21_pose_architectures) · HRNet, ViTPose, OpenPose, WholeBody  
`22` [Face Architectures](https://divine-benevolence.github.io/vision/22_face_architectures) · MTCNN, RetinaFace, MobileFaceNet, ArcFace  
`23` [Tracking Architectures](https://divine-benevolence.github.io/vision/23_tracking_architectures) · SORT, DeepSORT, ByteTrack, StrongSORT  
`24` [Vision Transformers](https://divine-benevolence.github.io/vision/24_vision_transformers) · ViT, DeiT, Swin, MAE, DINO, DINOv2  
`25` [Multimodal Architectures](https://divine-benevolence.github.io/vision/25_multimodal_architectures) · CLIP, BLIP-2, LLaVA, Grounding DINO, SAM 2

**Optimization**

`26` [Optimization Overview](https://divine-benevolence.github.io/vision/26_optimization_overview) · accuracy-speed-size triangle, profiling taxonomy  
`27` [Quantization](https://divine-benevolence.github.io/vision/27_quantization) · PTQ, QAT, INT8/FP8, mixed precision  
`28` [Pruning & Sparsification](https://divine-benevolence.github.io/vision/28_pruning_and_sparsification) · structured/unstructured, lottery ticket, ASP  
`29` [Knowledge Distillation](https://divine-benevolence.github.io/vision/29_knowledge_distillation) · feature mimicking, attention transfer  
`30` [Neural Architecture Search](https://divine-benevolence.github.io/vision/30_neural_architecture_search) · DARTS, Once-for-All, EfficientNet  
`31` [Efficient Inference](https://divine-benevolence.github.io/vision/31_efficient_inference) · ONNX, TensorRT, OpenVINO, TFLite, CoreML

**Data & Training**

`32` [Datasets](https://divine-benevolence.github.io/vision/32_datasets) · ImageNet, COCO, ADE20K, LFW, Kinetics, KITTI, MVTec  
`33` [Data Augmentation](https://divine-benevolence.github.io/vision/33_data_augmentation) · MixUp, CutMix, Mosaic, AutoAugment, Copy-Paste  
`34` [Training Recipes](https://divine-benevolence.github.io/vision/34_training_recipes) · loss functions, AdamW, LR schedules, EMA  
`35` [Self-Supervised Learning](https://divine-benevolence.github.io/vision/35_self_supervised_learning) · SimCLR, MoCo, BYOL, MAE, DINO

**Deployment & Ecosystem**

`36` [Deployment](https://divine-benevolence.github.io/vision/36_deployment) · ONNX export, Triton/TorchServe, edge (Jetson/mobile)  
`37` [Ecosystem & Libraries](https://divine-benevolence.github.io/vision/37_ecosystem_and_libraries) · timm, MMDetection, Detectron2, Ultralytics, Roboflow  
`38` [Evaluation & Benchmarks](https://divine-benevolence.github.io/vision/38_evaluation_and_benchmarks) · mAP computation, OKS, HOTA, FID, Rank-1

**Frontier**

`39` [Vision–Language Models](https://divine-benevolence.github.io/vision/39_vision_language_models) · CLIP ecosystem, GPT-4V, Gemini Vision  
`40` [Foundation Models](https://divine-benevolence.github.io/vision/40_foundation_models) · SAM, DINOv2, Florence-2, InternVL  
`41` [Generative Vision](https://divine-benevolence.github.io/vision/41_generative_vision) · GANs, VAEs, DDPM, Stable Diffusion, ControlNet  
`42` [The Frontier](https://divine-benevolence.github.io/vision/42_frontier) · world models, 3DGS, embodied AI, neuromorphic vision

**Appendices**

`A` [History of Computer Vision](https://divine-benevolence.github.io/vision/appendix_a_history) · Hubel & Wiesel → SAM 2  
`B` [Math Foundations](https://divine-benevolence.github.io/vision/appendix_b_math_foundations) · linear algebra, convolutions, Fourier, probability  
`C` [Glossary](https://divine-benevolence.github.io/vision/appendix_c_glossary) · every key term, acronym, and metric defined

</details>

---

<details>
<summary><kbd>NVIDIA</kbd> &nbsp;·&nbsp; 15 chapters &nbsp;<a href="https://divine-benevolence.github.io/nvidia/">↗</a></summary>
<br>

Silicon to supercomputers — GPUs, CUDA, interconnects, data centers

**Foundations**

`01` [GPU Fundamentals](https://divine-benevolence.github.io/nvidia/01_gpu_fundamentals) · CPU vs GPU, data types, memory hierarchy, roofline model  
`02` [GPU Microarchitecture](https://divine-benevolence.github.io/nvidia/02_gpu_microarchitecture) · Streaming Multiprocessors, Tensor Cores, warp execution  
`03` [CUDA Programming](https://divine-benevolence.github.io/nvidia/03_cuda_programming) · kernels, memory management, streams, Python bindings

**Software Stack**

`04` [NVIDIA Libraries](https://divine-benevolence.github.io/nvidia/04_nvidia_libraries) · cuBLAS, cuDNN, NCCL, CUTLASS, cuSPARSE  
`05` [Optimization Stack](https://divine-benevolence.github.io/nvidia/05_optimization_stack) · TensorRT, TensorRT-LLM, ModelOpt, Triton Inference Server  
`06` [NVIDIA Models](https://divine-benevolence.github.io/nvidia/06_nvidia_models) · Nemotron, Alpamayo, NeMo, ASR/TTS, NIM microservices

**Scaling**

`07` [Parallelism on GPUs](https://divine-benevolence.github.io/nvidia/07_parallelism) · data, tensor, pipeline, expert parallelism, ZeRO  
`08` [GPU Generations](https://divine-benevolence.github.io/nvidia/08_gpu_generations) · GeForce 30→50, H100, H200, B200 — features & VRAM  
`09` [NVIDIA CPUs](https://divine-benevolence.github.io/nvidia/09_nvidia_cpus) · Grace CPU, Grace Hopper Superchip, ARM in data center

**Infrastructure & Economics**

`10` [Multi-GPU Interconnects](https://divine-benevolence.github.io/nvidia/10_multi_gpu_interconnects) · NVLink, NVSwitch, PCIe, InfiniBand  
`11` [Data Center Architectures](https://divine-benevolence.github.io/nvidia/11_data_center_architectures) · DGX, HGX, SuperPOD, DGX Cloud, full rack design  
`12` [GPU Economics & Tokenomics](https://divine-benevolence.github.io/nvidia/12_gpu_economics) · cost per token, TCO analysis, cloud vs on-prem  
`13` [ASICs & GPU Competitors](https://divine-benevolence.github.io/nvidia/13_asics_and_competitors) · Cerebras, Groq, Google TPU, Intel Gaudi

**Appendices**

`A` Company History & Timeline *(planned)* · from a Denny’s booth (1993) to $3T market cap  
`B` Future Roadmap *(planned)* · Rubin, Vera, photonic interconnects, quantum

</details>

---

<details>
<summary><kbd>INFERENCE</kbd> &nbsp;·&nbsp; 12 chapters &nbsp;<a href="https://divine-benevolence.github.io/inference/">↗</a></summary>
<br>

Quantized model to production — engines, runtimes, compilers, serving

`01` [Grand Overview](https://divine-benevolence.github.io/inference/01_grand_overview) · full stack: PyTorch model → hardware execution  
`02` [Glossary & Concept Map](https://divine-benevolence.github.io/inference/02_glossary_and_concept_map) · every term defined + visual relationship maps  
`03` [Inference Engines Deep Dive](https://divine-benevolence.github.io/inference/03_inference_engines) · vLLM, SGLang, llama.cpp, TensorRT-LLM — compared  
`04` [Runtimes & Backends](https://divine-benevolence.github.io/inference/04_runtimes_and_backends) · ONNX Runtime, CUDA, ROCm, OpenVINO, ExecuTorch  
`05` [Hardware Landscape](https://divine-benevolence.github.io/inference/05_hardware_landscape) · NVIDIA, AMD, Intel, TPUs, NPUs, custom ASICs  
`06` [Quantization to Deployment Bridge](https://divine-benevolence.github.io/inference/06_quantization_to_deployment) · how your quantized model gets deployed end-to-end  
`07` [Company Landscape](https://divine-benevolence.github.io/inference/07_company_landscape) · NVIDIA, Renesas, Synopsys, Qualcomm  
`08` [Model Formats & Serialization](https://divine-benevolence.github.io/inference/08_model_formats) · GGUF, ONNX, SafeTensors, TorchScript  
`09` [Serving Infrastructure & Middleware](https://divine-benevolence.github.io/inference/09_serving_and_middleware) · Triton, KServe, API gateways, load balancers  
`10` [Edge & Embedded Deployment](https://divine-benevolence.github.io/inference/10_edge_and_embedded) · TFLite, ExecuTorch, microcontrollers, Renesas MCUs  
`11` [Compiler Stack](https://divine-benevolence.github.io/inference/11_compiler_stack) · TVM, XLA, Triton compiler, MLIR  
`12` [Practical Code Guide](https://divine-benevolence.github.io/inference/12_practical_code_guide) · PyTorch → quantize → export → deploy → serve

</details>

---

<details>
<summary><kbd>AGENTS</kbd> &nbsp;·&nbsp; 14 chapters &nbsp;<a href="https://divine-benevolence.github.io/agents/">↗</a></summary>
<br>

Zero to agent developer — tools, memory, planning, multi-agent systems

**Foundation**

`01` [What Are Agents?](https://divine-benevolence.github.io/agents/01_what_are_agents) · definition, paradigm shift, when to use agents vs plain LLMs  
`02` [History & Evolution](https://divine-benevolence.github.io/agents/02_history_and_evolution) · ELIZA → expert systems → ReAct → autonomous agents  
`03` [Anatomy of an Agent](https://divine-benevolence.github.io/agents/03_anatomy_of_an_agent) · the 4 pillars: LLM brain, tools, memory, planning  
`04` [The Agent Loop](https://divine-benevolence.github.io/agents/04_the_agent_loop) · observe → think → act cycle, autonomous execution

**Core Capabilities**

`05` [Tools & Function Calling](https://divine-benevolence.github.io/agents/05_tools_and_function_calling) · function calling APIs, MCP protocol, custom tools  
`06` [Memory Systems](https://divine-benevolence.github.io/agents/06_memory_systems) · working memory, short/long-term, vector stores, RAG  
`07` [Planning & Reasoning](https://divine-benevolence.github.io/agents/07_planning_and_reasoning) · CoT, ReAct, Reflexion, task decomposition, self-correction

**Scaling Up**

`08` [Multi-Agent Systems](https://divine-benevolence.github.io/agents/08_multi_agent_systems) · communication patterns, supervisor & swarm architectures  
`09` [Agentic Frameworks & SDKs](https://divine-benevolence.github.io/agents/09_agentic_frameworks) · LangGraph, CrewAI, AutoGen, OpenAI Agents SDK

**Hands-On & Production**

`10` [Build Your First Agent](https://divine-benevolence.github.io/agents/10_build_your_first_agent) · research assistant with OpenAI SDK + LangGraph  
`11` [Agentic Design Patterns](https://divine-benevolence.github.io/agents/11_agentic_design_patterns) · router, orchestrator-worker, evaluator-optimizer, HITL  
`12` [Deployment & Production](https://divine-benevolence.github.io/agents/12_deployment_and_production) · observability, cost management, safety guardrails  
`13` [Open Source Landscape](https://divine-benevolence.github.io/agents/13_open_source_landscape) · 30+ curated projects: frameworks, apps, benchmarks, infra  
`14` [Career Guide](https://divine-benevolence.github.io/agents/14_career_guide) · skills roadmap, portfolio projects, interview topics

</details>

---

<details>
<summary><kbd>CHIPS</kbd> &nbsp;·&nbsp; 43 chapters &nbsp;<a href="https://divine-benevolence.github.io/chips/">↗</a></summary>
<br>

From sand to supercomputers — the silicon behind every optimization decision

**Foundations — What Is a Chip?**

`01` [What Is a Chip?](https://divine-benevolence.github.io/chips/01_what_is_a_chip) · sand → silicon → transistors, the MOSFET, Moore’s Law  
`02` [Transistors to Logic](https://divine-benevolence.github.io/chips/02_transistors_to_logic) · Boolean algebra, gates, flip-flops, the ALU  
`03` [Number Representation](https://divine-benevolence.github.io/chips/03_number_representation) · two’s complement, fixed vs floating point, IEEE-754  
`04` [Anatomy of a Processor](https://divine-benevolence.github.io/chips/04_anatomy_of_a_processor) · von Neumann vs Harvard, datapath, the clock, pipelining  
`05` [Instruction Sets](https://divine-benevolence.github.io/chips/05_instruction_sets) · ISA vs microarchitecture, RISC vs CISC, x86/ARM/RISC-V  
`06` [Languages & Nomenclature](https://divine-benevolence.github.io/chips/06_languages_and_nomenclature) · firmware, microcode, Verilog/VHDL, HLS, CUDA, Triton  
`07` [Types of Chips — Taxonomy](https://divine-benevolence.github.io/chips/07_types_of_chips_taxonomy) · CPU/GPU/TPU/NPU/DSP/ISP/FPGA/ASIC/SoC in one map

**Parallelism, Memory & Movement**

`08` [Parallel Processing](https://divine-benevolence.github.io/chips/08_parallel_processing) · ILP, SIMD/SIMT, multicore, Flynn, Amdahl vs Gustafson  
`09` [Memory Types](https://divine-benevolence.github.io/chips/09_memory_types) · registers, SRAM, DRAM, DDR/GDDR/HBM — latency & bandwidth  
`10` [Memory Management](https://divine-benevolence.github.io/chips/10_memory_management) · virtual memory, MMU/TLB, cache coherence, NUMA  
`11` [Memory Wall & Bandwidth](https://divine-benevolence.github.io/chips/11_memory_wall_and_bandwidth) · roofline, arithmetic intensity — why bandwidth bounds ML  
`12` [Buses & Interconnects](https://divine-benevolence.github.io/chips/12_buses_and_interconnects) · NoC, AXI, PCIe, CXL, NVLink, UALink — topologies  
`13` [Reliability & Fault Tolerance](https://divine-benevolence.github.io/chips/13_reliability_and_fault_tolerance) · ECC, RAS, soft errors, silent data corruption

**The Chips Themselves**

`14` [CPUs](https://divine-benevolence.github.io/chips/14_cpus) · out-of-order superscalar cores, branch prediction, caches  
`15` [GPUs](https://divine-benevolence.github.io/chips/15_gpus) · SIMT, SMs, warps, tensor cores — why GPUs won ML  
`16` [TPUs & Systolic Arrays](https://divine-benevolence.github.io/chips/16_tpus_and_systolic_arrays) · systolic arrays, matrix units, TPU v1 → Trillium  
`17` [NPUs & Edge AI](https://divine-benevolence.github.io/chips/17_npus_and_edge_ai) · Apple Neural Engine, Qualcomm Hexagon, Renesas DRP-AI  
`18` [DSPs](https://divine-benevolence.github.io/chips/18_dsps) · MAC units, VLIW, signal-processing pipelines  
`19` [ISPs](https://divine-benevolence.github.io/chips/19_isps) · image signal processors and the camera pipeline  
`20` [FPGAs](https://divine-benevolence.github.io/chips/20_fpgas) · LUTs, reconfigurable fabric, AI on FPGA  
`21` [ASICs](https://divine-benevolence.github.io/chips/21_asics) · the FPGA→ASIC spectrum, NRE, the AI-ASIC boom  
`22` [SoCs](https://divine-benevolence.github.io/chips/22_socs) · integration, chiplets, heterogeneous compute, Apple M-series

**Datatypes**

`23` [Number Formats Deep Dive](https://divine-benevolence.github.io/chips/23_number_formats_deep_dive) · FP32→FP4, INT8→INT1, microscaling (MXFP, NVFP4)  
`24` [Datatypes & Silicon](https://divine-benevolence.github.io/chips/24_datatypes_and_silicon) · how a format reshapes the multiplier and tensor core

**Optimization — Hardware View**

`25` [Quantization — Hardware View](https://divine-benevolence.github.io/chips/25_quantization_hardware_view) · how low precision saves area, power and bandwidth  
`26` [Sparsity — Hardware View](https://divine-benevolence.github.io/chips/26_sparsity_hardware_view) · structured 2:4 sparsity, sparse tensor cores, real limits

**From Hardware to Usage**

`27` [Why GPUs Won AI](https://divine-benevolence.github.io/chips/27_why_gpus_won_ai) · GPU parallelism mapped onto neural-net math  
`28` [Multi-GPU & Distributed Training](https://divine-benevolence.github.io/chips/28_multi_gpu_and_distributed_training) · DP/TP/PP/EP, FSDP, ZeRO — why 70B won’t fit on one GPU  
`29` [Memory Hierarchy in Action](https://divine-benevolence.github.io/chips/29_memory_hierarchy_in_action) · how memory limits drive KV-cache, batching, offloading  
`30` [Datatypes Drive Optimization](https://divine-benevolence.github.io/chips/30_datatypes_drive_optimization_choices) · when INT8, when FP8, when 2:4 sparsity

**Design, Verification & Test**

`31` [Chip Design Flow](https://divine-benevolence.github.io/chips/31_chip_design_flow) · spec → RTL → synthesis → place & route → tapeout  
`32` [Verification & Validation](https://divine-benevolence.github.io/chips/32_chip_verification_and_validation) · simulation, UVM, formal, coverage, DFT, post-silicon

**The Industry**

`33` [Design-Paradigm Wars](https://divine-benevolence.github.io/chips/33_design_paradigm_wars) · NVIDIA vs AMD vs Intel vs ARM — how the lead changed hands  
`34` [Generational Improvements](https://divine-benevolence.github.io/chips/34_generational_improvements) · process nodes, bandwidth growth, tabulated family histories  
`35` [Where the Industry Is Headed](https://divine-benevolence.github.io/chips/35_where_the_industry_is_headed) · chiplets, 3D stacking, CXL, co-packaged optics, post-Moore

**Appendices**

`A` [How Chips Are Made](https://divine-benevolence.github.io/chips/appendix_a_how_chips_are_made) · wafer → fab → EUV → etch → packaging → test, yield & binning  
`B` [Foundry Ecosystem](https://divine-benevolence.github.io/chips/appendix_b_foundry_ecosystem) · TSMC/Samsung/Intel, the fabless model, EDA tools, IP cores  
`C` [Photonics](https://divine-benevolence.github.io/chips/appendix_c_photonics) · silicon photonics, co-packaged optics, optical compute  
`D` [Power & Thermals](https://divine-benevolence.github.io/chips/appendix_d_power_and_thermals) · power delivery, DVFS, cooling, performance-per-watt  
`E` [Packaging & Integration](https://divine-benevolence.github.io/chips/appendix_e_packaging) · 2.5D/3D, CoWoS, interposers, HBM stacking, chiplets/UCIe  
`F` [Glossary](https://divine-benevolence.github.io/chips/appendix_f_glossary) · every acronym and term in one place  
`G` [Resources](https://divine-benevolence.github.io/chips/appendix_g_resources) · books, courses, channels, blogs, papers, podcasts  
`H` [The Life of a Running Computer](https://divine-benevolence.github.io/chips/appendix_h_how_a_computer_runs) · power-on, interrupts, the scheduler, what “idle” really is

</details>

---

<details>
<summary><kbd>SOFTWARE ENGINEERING</kbd> &nbsp;·&nbsp; 23 chapters &nbsp;<a href="https://divine-benevolence.github.io/software/">↗</a></summary>
<br>

Scripts to production — engineering practice for ML practitioners

**Foundations**

`01` [Software Development Lifecycle](https://divine-benevolence.github.io/software/01_software_development_lifecycle) · Agile & Scrum for ML teams, sprint planning  
`02` [Version Control with Git](https://divine-benevolence.github.io/software/02_version_control_with_git) · branching strategies, conventional commits, monorepos  
`03` [Code Quality & Style](https://divine-benevolence.github.io/software/03_code_quality_and_style) · Ruff, Black, mypy, PEP 8, pre-commit hooks  
`04` [Testing for ML Software](https://divine-benevolence.github.io/software/04_testing_for_ml_software) · pytest, property-based testing, ML-specific patterns  
`05` [Design Patterns](https://divine-benevolence.github.io/software/05_design_patterns) · Strategy, Factory, Observer, Registry, Pipeline for ML

**Architecture & Design**

`06` [OOP & Functional Design](https://divine-benevolence.github.io/software/06_oop_and_functional_design) · SOLID, composition vs inheritance, Pydantic  
`07` [API Design & REST](https://divine-benevolence.github.io/software/07_api_design_and_rest) · FastAPI for model serving, gRPC, versioning  
`08` [Documentation](https://divine-benevolence.github.io/software/08_documentation) · Sphinx/MkDocs, docstrings, ADRs, README-driven dev  
`09` [Dependency & Package Management](https://divine-benevolence.github.io/software/09_dependency_and_package_management) · pip, conda, uv, lock files  
`10` [Build Systems & Automation](https://divine-benevolence.github.io/software/10_build_systems_and_automation) · Makefiles, CI/CD with GitHub Actions

**Infrastructure & Operations**

`11` [Containerization & Reproducibility](https://divine-benevolence.github.io/software/11_containerization_and_reproducibility) · Docker, multi-stage builds, NVIDIA container toolkit  
`12` [Configuration Management](https://divine-benevolence.github.io/software/12_configuration_management) · Hydra, OmegaConf, feature flags, 12-factor app  
`13` [Logging, Monitoring & Observability](https://divine-benevolence.github.io/software/13_logging_monitoring_and_observability) · structured logging, W&B, MLflow  
`14` [Error Handling & Debugging](https://divine-benevolence.github.io/software/14_error_handling_and_debugging) · pdb/ipdb, profiling, debugging distributed systems  
`15` [Code Review & Collaboration](https://divine-benevolence.github.io/software/15_code_review_and_collaboration) · PR best practices, trunk-based development, RFC process

**Systems & Performance**

`16` [Software Architecture](https://divine-benevolence.github.io/software/16_software_architecture) · monolith vs microservices, event-driven, ML pipeline architectures  
`17` [Performance & Profiling](https://divine-benevolence.github.io/software/17_performance_and_profiling) · cProfile, line_profiler, memory management, concurrency  
`18` [Security Best Practices](https://divine-benevolence.github.io/software/18_security_best_practices) · secrets management, OWASP basics, secure ML pipelines  
`19` [Data Engineering Basics](https://divine-benevolence.github.io/software/19_data_engineering_basics) · ETL/ELT, data validation, DVC, storage patterns  
`20` [ML System Design](https://divine-benevolence.github.io/software/20_ml_system_design) · model registry, feature stores, A/B testing, MLOps

**Appendices**

`A` [Package Management Deep Dive](https://divine-benevolence.github.io/software/appendix_a_package_management) · conda vs uv vs pip — complete workflows  
`B` [Unix & Shell Essentials](https://divine-benevolence.github.io/software/appendix_b_unix_and_shell) · shell scripting, SSH, tmux, cron, dotfiles  
`C` [VSCode Advanced Setup](https://divine-benevolence.github.io/software/appendix_c_vscode_setup) · extensions, debugging configs, remote dev, Copilot

</details>

---

<details>
<summary><kbd>DESIGN PATTERNS</kbd> &nbsp;·&nbsp; 42 chapters &nbsp;<a href="https://divine-benevolence.github.io/design-patterns/">↗</a></summary>
<br>

GoF to agentic AI — design patterns for Python, ML and production systems

**Foundations**

`01` [Introduction to Design Patterns](https://divine-benevolence.github.io/design-patterns/01_introduction) · GoF history, the creational/structural/behavioral taxonomy  
`02` [SOLID Principles in Python](https://divine-benevolence.github.io/design-patterns/02_solid_principles) · all five, with dataset, model-head and trainer examples  
`03` [Python Idioms & Protocols](https://divine-benevolence.github.io/design-patterns/03_python_idioms) · context managers, descriptors, ABCs, Protocol, dataclasses

**Creational Patterns**

`04` [Factory & Abstract Factory](https://divine-benevolence.github.io/design-patterns/04_factory) · model, loss, dataset and transform factories from config  
`05` [Builder Pattern](https://divine-benevolence.github.io/design-patterns/05_builder) · pipeline and config builders without telescoping constructors  
`06` [Singleton, Borg & Registry](https://divine-benevolence.github.io/design-patterns/06_registry) · config and model registries, plugin systems, safe global state  
`07` [Prototype & Object Pool](https://divine-benevolence.github.io/design-patterns/07_prototype) · model cloning, GPU memory pools, tensor buffer reuse  
`08` [Dependency Injection](https://divine-benevolence.github.io/design-patterns/08_dependency_injection) · inversion of control, interface-based design, testability

**Structural Patterns**

`09` [Composite & Module Hierarchy](https://divine-benevolence.github.io/design-patterns/09_composite) · nn.Module as a composite tree, recursive forward()  
`10` [Adapter & Bridge](https://divine-benevolence.github.io/design-patterns/10_adapter_bridge) · HuggingFace ↔ PyTorch bridges, data format adapters  
`11` [Decorator & Wrapper](https://divine-benevolence.github.io/design-patterns/11_decorator) · augmentation wrappers, timing, caching, instrumentation  
`12` [Facade & Service Layer](https://divine-benevolence.github.io/design-patterns/12_facade) · Trainer, Pipeline — unified APIs that hide complexity  
`13` [Proxy & Lazy Loading](https://divine-benevolence.github.io/design-patterns/13_proxy) · remote model proxies, lazy tensor loading, test mocks  
`14` [Flyweight & Parameter Sharing](https://divine-benevolence.github.io/design-patterns/14_flyweight) · shared embeddings, weight tying, cross-layer sharing

**Behavioral Patterns**

`15` [Strategy Pattern](https://divine-benevolence.github.io/design-patterns/15_strategy) · interchangeable losses, optimizers, samplers, augmentation policies  
`16` [Observer, Callback & Event System](https://divine-benevolence.github.io/design-patterns/16_observer) · training callbacks, PyTorch hooks, W&B integration  
`17` [Template Method & Training Loop](https://divine-benevolence.github.io/design-patterns/17_template_method) · skeleton algorithms, Lightning’s training_step  
`18` [Chain of Responsibility & Transform Pipelines](https://divine-benevolence.github.io/design-patterns/18_chain) · transforms.Compose, middleware stacks, filter pipelines  
`19` [Command & Job Scheduler](https://divine-benevolence.github.io/design-patterns/19_command) · experiment queuing, reproducible job dispatch  
`20` [State Machine & Lifecycle](https://divine-benevolence.github.io/design-patterns/20_state) · init → training → eval → serving, agent state management  
`21` [Iterator, Generator & Lazy Datasets](https://divine-benevolence.github.io/design-patterns/21_iterator) · DataLoader internals, IterableDataset, WebDataset  
`22` [Visitor & Graph Traversal](https://divine-benevolence.github.io/design-patterns/22_visitor) · FLOPs counting, ONNX export, pruning masks, .apply()

**PyTorch Design Patterns**

`23` [nn.Module Composition Patterns](https://divine-benevolence.github.io/design-patterns/23_module_composition) · Sequential, ModuleList, ModuleDict, skip connections  
`24` [Hook Pattern](https://divine-benevolence.github.io/design-patterns/24_hooks) · forward/backward hooks, activation extraction, Grad-CAM internals  
`25` [Custom Training Components](https://divine-benevolence.github.io/design-patterns/25_custom_components) · custom losses, optimizers, schedulers, samplers, collate fns  
`26` [Checkpoint & Serialization](https://divine-benevolence.github.io/design-patterns/26_checkpoint) · state_dict, safetensors, resumable & distributed checkpointing  
`27` [Distributed & Parallel Patterns](https://divine-benevolence.github.io/design-patterns/27_distributed) · DDP, FSDP, pipeline & tensor parallelism, ZeRO stages

**ML Pipeline & MLOps Patterns**

`28` [Data Pipeline & DAG Patterns](https://divine-benevolence.github.io/design-patterns/28_data_pipeline) · Kedro, Airflow, Prefect, Metaflow, lineage, DVC  
`29` [Configuration Management Pattern](https://divine-benevolence.github.io/design-patterns/29_configuration) · Hydra, OmegaConf, structured configs, feature flags  
`30` [Experiment Tracking & Reproducibility](https://divine-benevolence.github.io/design-patterns/30_experiment_tracking) · MLflow, W&B, artifact versioning, determinism  
`31` [Model Serving Patterns](https://divine-benevolence.github.io/design-patterns/31_serving) · REST/gRPC, shadow deployment, A/B testing, canary releases  
`32` [Resilience Patterns for ML](https://divine-benevolence.github.io/design-patterns/32_resilience) · circuit breaker, bulkhead, retry with backoff, fallback models

**Agentic & LLM Design Patterns**

`33` [ReAct & Chain-of-Thought](https://divine-benevolence.github.io/design-patterns/33_react) · observe-think-act, scratchpad reasoning, self-correction  
`34` [Router & Dispatcher Pattern](https://divine-benevolence.github.io/design-patterns/34_router) · LLM routing, multi-model switching, intent classification  
`35` [Orchestrator-Worker Pattern](https://divine-benevolence.github.io/design-patterns/35_orchestrator_worker) · task delegation, parallel sub-agents, result aggregation  
`36` [Evaluator-Optimizer Pattern](https://divine-benevolence.github.io/design-patterns/36_evaluator_optimizer) · self-reflection loops, auto-refinement, process reward models  
`37` [RAG & Retrieval Patterns](https://divine-benevolence.github.io/design-patterns/37_rag) · dense/hybrid retrieval, reranking, context compression, self-RAG  
`38` [Multi-Agent Communication](https://divine-benevolence.github.io/design-patterns/38_multi_agent) · message passing, blackboard, publish-subscribe, agent handoffs  
`39` [Memory & Context Management](https://divine-benevolence.github.io/design-patterns/39_memory) · episodic & semantic memory, KV-cache eviction strategies

**Appendices**

`A` [Pattern Quick Reference](https://divine-benevolence.github.io/design-patterns/appendix_a_quick_reference) · all 39 patterns on one page — intent, participants, use case  
`B` [Anti-Patterns in ML](https://divine-benevolence.github.io/design-patterns/appendix_b_antipatterns) · god module, spaghetti training loop, data leakage — and the refactor  
`C` [Glossary](https://divine-benevolence.github.io/design-patterns/appendix_c_glossary) · every pattern term from Abstract Factory to ZeRO

</details>

---

<details>
<summary><kbd>PYTORCH ESSENTIALS</kbd> &nbsp;·&nbsp; 20 chapters &nbsp;<a href="https://divine-benevolence.github.io/pytorch-essentials/">↗</a></summary>
<br>

Tensors to multi-GPU — code-first PyTorch, minimal prose

**Foundations**

`01` [Tensors](https://divine-benevolence.github.io/pytorch-essentials/01_tensors) · dtypes, views vs copies, memory layout, strides, broadcasting  
`02` [Autograd](https://divine-benevolence.github.io/pytorch-essentials/02_autograd) · the graph, .backward(), custom autograd functions, checkpointing  
`03` [nn.Module & Building Blocks](https://divine-benevolence.github.io/pytorch-essentials/03_nn_module) · module anatomy, parameter registration, hooks, state_dict  
`04` [Data Loading & Preprocessing](https://divine-benevolence.github.io/pytorch-essentials/04_data_loading) · Dataset, DataLoader, samplers, prefetching, streaming  
`05` [Training Loop Anatomy](https://divine-benevolence.github.io/pytorch-essentials/05_training_loop) · the canonical loop, clipping, accumulation, early stopping  
`06` [Optimizers & Schedulers](https://divine-benevolence.github.io/pytorch-essentials/06_optimizers_schedulers) · SGD, Adam, AdamW, LAMB, warmup, cosine decay  
`07` [Loss Functions](https://divine-benevolence.github.io/pytorch-essentials/07_loss_functions) · cross-entropy, focal, contrastive, numerical stability

**Architecture Patterns**

`08` [CNNs in PyTorch](https://divine-benevolence.github.io/pytorch-essentials/08_cnns) · Conv2d internals, receptive fields, residual blocks  
`09` [RNNs, LSTMs & Sequence Models](https://divine-benevolence.github.io/pytorch-essentials/09_rnns_lstms) · packed sequences, bidirectional, when to use vs transformers  
`10` [Transformers from Scratch](https://divine-benevolence.github.io/pytorch-essentials/10_transformers) · self-attention, multi-head, nn.Transformer vs custom  
`11` [Transfer Learning & Pretrained Models](https://divine-benevolence.github.io/pytorch-essentials/11_transfer_learning) · feature extraction, freezing layers, domain adaptation

**Performance & Optimization**

`12` [Mixed Precision & AMP](https://divine-benevolence.github.io/pytorch-essentials/12_mixed_precision) · torch.amp, GradScaler, BF16 vs FP16, loss scaling  
`13` [Memory Management & Profiling](https://divine-benevolence.github.io/pytorch-essentials/13_memory_profiling) · the profiler, bottleneck analysis, activation checkpointing  
`14` [Custom CUDA Extensions](https://divine-benevolence.github.io/pytorch-essentials/14_cuda_extensions) · C++/CUDA extensions, Triton kernels, fused operations  
`15` [TorchScript & torch.compile](https://divine-benevolence.github.io/pytorch-essentials/15_torch_compile) · tracing vs scripting, graph breaks, dynamic shapes, AOTAutograd

**Scaling**

`16` [Multi-GPU Training & Inference](https://divine-benevolence.github.io/pytorch-essentials/16_multi_gpu) · DDP, FSDP, tensor/pipeline parallelism, DeepSpeed, multi-node

**Engineering**

`17` [Debugging & Reproducibility](https://divine-benevolence.github.io/pytorch-essentials/17_debugging) · deterministic mode, anomaly detection, common NaN sources  
`18` [Production Deployment](https://divine-benevolence.github.io/pytorch-essentials/18_deployment) · TorchServe, ONNX export, torch.export, mobile/edge

**Appendices**

`A` [PyTorch Internals](https://divine-benevolence.github.io/pytorch-essentials/appendix_a_internals) · dispatcher, TensorImpl, ATen, C10, operator registration  
`B` [Common Pitfalls](https://divine-benevolence.github.io/pytorch-essentials/appendix_b_pitfalls) · the 30 most common PyTorch bugs and how to avoid them

</details>

---

<details>
<summary><kbd>MODELS</kbd> &nbsp;·&nbsp; 8 chapters &nbsp;<a href="https://divine-benevolence.github.io/models/">↗</a></summary>
<br>

Architecture deep-dives across model generations and families

**Model Families**

`01` [Qwen](https://divine-benevolence.github.io/models/01_Qwen) · v1 → 1.5 → 2 → 2.5 → 3  
`02` [Llama](https://divine-benevolence.github.io/models/02_Llama) · v1 → 2 → 3 → 3.1 → 3.2 → 3.3 → 4  
`03` DeepSeek *(planned)* · V1 → V2 → V3 → R1 · planned  
`04` [Gemma](https://divine-benevolence.github.io/models/04_Gemma) · v1 → 2 → 3 → 4  
`05` Mistral *(planned)* · 7B → Mixtral → Large · planned  
`06` Phi *(planned)* · v1 → 1.5 → 2 → 3 → 4 · planned  
`07` [Alpamayo](https://divine-benevolence.github.io/models/07_Alpamayo) · R1 → 1.5 (VLA)  
`08` [Vision Transformer (ViT)](https://divine-benevolence.github.io/models/08_ViT) · ViT → DeiT → BEiT → MAE → DINOv2 → EVA-02 → ViT-22B

</details>

---

<details>
<summary><kbd>CODE</kbd> &nbsp;·&nbsp; 11 chapters &nbsp;<a href="https://divine-benevolence.github.io/code/">↗</a></summary>
<br>

Package-by-package ML coding reference — copy-paste-ready patterns

**Data & Visualization**

`01` [NumPy](https://divine-benevolence.github.io/code/01_numpy) · array ops, broadcasting, indexing, memory layout, linear algebra  
`02` [OpenCV](https://divine-benevolence.github.io/code/02_opencv) · image I/O, color spaces, transforms, video, contours, DNN module  
`03` [Matplotlib](https://divine-benevolence.github.io/code/03_matplotlib) · figures, subplots, image display, annotations, styling  
`04` [tqdm](https://divine-benevolence.github.io/code/04_tqdm) · progress bars, nested loops, pandas integration

**Training & Models**

`05` [TorchVision](https://divine-benevolence.github.io/code/05_torchvision) · transforms v2, datasets, pretrained models, detection  
`06` [TorchAO](https://divine-benevolence.github.io/code/06_torchao) · quantization, sparsity, int8/int4, autoquant, kernel fusion  
`07` [TorchMetrics](https://divine-benevolence.github.io/code/07_torchmetrics) · classification, detection, segmentation metrics, DDP

**Experiment Tracking**

`08` [Weights & Biases](https://divine-benevolence.github.io/code/08_wandb) · logging, sweeps, artifacts, tables, model registry, reports  
`09` [MLflow](https://divine-benevolence.github.io/code/09_mlflow) · tracking, model registry, serving, projects, recipes

**Detection & Deployment**

`10` [Ultralytics](https://divine-benevolence.github.io/code/10_ultralytics) · YOLOv8/11 — train, val, predict, export, track, pose  
`11` [TensorRT](https://divine-benevolence.github.io/code/11_tensorrt) · ONNX conversion, engine building, INT8 calibration, dynamic shapes

</details>

---

<details>
<summary><kbd>METRICS</kbd> &nbsp;·&nbsp; 58 metrics &nbsp;<a href="https://divine-benevolence.github.io/metrics/">↗</a></summary>
<br>

Pick the right metric, know where it breaks

**Tensor Comparison & Numerical Debugging** · `Cosine Similarity` `RMSE` `RRMSE` `MAE` `torch.allclose` `SNR` `SQNR` `KL Divergence` `L1/L2 Norm Diff` `Max Absolute Error` `Pearson/Spearman`

**General Regression** · `MSE` `RMSE` `MAE` `MAPE` `R²` `Huber Loss` `SMAPE`

**Classification** · `Accuracy` `Precision` `Recall` `F1` `ROC-AUC` `PR-AUC` `MCC` `Cohen’s Kappa` `Specificity` `Top-K Accuracy`

**Object Detection** · `mAP` `Average Recall` `IoU` `GIoU` `DIoU` `CIoU`

**Segmentation** · `Dice` `IoU (Jaccard)` `Pixel Accuracy` `Boundary F1`

**Generative & Distribution Quality** · `FID` `Inception Score` `LPIPS` `SSIM` `PSNR` `BLEU` `ROUGE` `METEOR` `CIDEr` `BERTScore`

**Ranking & Retrieval** · `NDCG` `MRR` `Precision@K` `Recall@K` `MAP@K`

**Calibration & Uncertainty** · `ECE` `MCE` `Brier Score` `NLL` `Reliability Diagrams`

</details>

---

<details>
<summary><kbd>EVALS</kbd> &nbsp;·&nbsp; 4 chapters &nbsp;<a href="https://divine-benevolence.github.io/evals/">↗</a></summary>
<br>

The math, datasets and caveats behind every major LLM/VLM benchmark

`01` [Wikitext Perplexity](https://divine-benevolence.github.io/evals/01_wikitext_perplexity) · language modelling quality, training progress, regression detection  
`02` [MMLU](https://divine-benevolence.github.io/evals/02_mmlu) · broad academic knowledge across 57 subjects  
`03` [MMMU](https://divine-benevolence.github.io/evals/03_mmmu) · college-level multimodal understanding across 30 subjects  
`04` [RealWorldQA](https://divine-benevolence.github.io/evals/04_realworldqa) · real-world spatial and visual understanding from photos

</details>

---

<details>
<summary><kbd>OBJECT DETECTION</kbd> &nbsp;·&nbsp; 62 chapters &nbsp;<a href="https://divine-benevolence.github.io/object-detection/">↗</a></summary>
<br>

IoU to YOLO26 — assignment, losses, DETRs, open-vocabulary, edge deployment

**Orientation**

`00` [The Whole Field on One Page](https://divine-benevolence.github.io/object-detection/00_grand_overview) · six decisions inside every detector, the model map, what to read first  
`01` [A Short History of Finding Things](https://divine-benevolence.github.io/object-detection/01_history) · Viola–Jones → DPM → R-CNN → YOLO/SSD → RetinaNet → DETR → RT-DETR

**Foundations**

`02` [The Detection Problem, Formally](https://divine-benevolence.github.io/object-detection/02_the_detection_problem) · output sets, box parameterisations, coordinate conventions  
`03` [IoU and Its Family](https://divine-benevolence.github.io/object-detection/03_iou_family) · IoU, GIoU, DIoU, CIoU, EIoU, SIoU, NWD, ProbIoU, derived  
`04` [Anchors, Points and Queries](https://divine-benevolence.github.io/object-detection/04_anchors_points_queries) · three ways a network proposes boxes, strides, grids  
`05` [Label Assignment](https://divine-benevolence.github.io/object-detection/05_label_assignment) · hidden heart of detection, max-IoU, ATSS, OTA/SimOTA, TAL  
`06` [Losses](https://divine-benevolence.github.io/object-detection/06_losses) · focal, QFL, VFL, IoU losses, DFL, L1  
`07` [Post-Processing & NMS](https://divine-benevolence.github.io/object-detection/07_post_processing) · greedy, batched, Soft-, DIoU-, Matrix-NMS, WBF — and going NMS-free  
`08` [Metrics](https://divine-benevolence.github.io/object-detection/08_metrics) · AP as pycocotools computes it, AR, LVIS AP, TIDE, how mAP misleads  
`09` [Datasets, Formats & Annotation](https://divine-benevolence.github.io/object-detection/09_datasets_and_annotation) · COCO, Objects365, LVIS, OpenImages, RF100-VL  
`10` [Augmentation](https://divine-benevolence.github.io/object-detection/10_augmentation) · box-aware geometry, mosaic, mixup, copy-paste, LSJ, letterbox

**Building Blocks**

`11` [Backbones](https://divine-benevolence.github.io/object-detection/11_backbones) · ResNet → CSPDarknet → ELAN/GELAN → RepVGG → HGNetV2 → ViT/DINOv2/v3  
`12` [Necks](https://divine-benevolence.github.io/object-detection/12_necks) · FPN, PAN, BiFPN, RepGFPN, gather-and-distribute, hybrid encoders  
`13` [Heads](https://divine-benevolence.github.io/object-detection/13_heads) · coupled vs decoupled, anchor-based vs free, DFL heads

**The Detector Landscape**

`14` [Classic Detectors](https://divine-benevolence.github.io/object-detection/14_classic_detectors) · the R-CNN family, SSD, RetinaNet, FCOS, CenterNet, EfficientDet  
`15` [Very Tiny Detectors](https://divine-benevolence.github.io/object-detection/15_tiny_detectors) · sub-1 M-parameter and MCU detectors, FOMO, Yolo-Fastest, NanoDet  
`16` [Edge Detectors](https://divine-benevolence.github.io/object-detection/16_edge_detectors) · phones, Jetson, NPUs, what makes a model edge-friendly  
`17` [Large Detectors](https://divine-benevolence.github.io/object-detection/17_large_detectors) · Co-DETR, DINO with Swin-L/ViT-L, Objects365 pre-training, the 60+ AP club  
`18` [DETR and Its Descendants](https://divine-benevolence.github.io/object-detection/18_detr_family) · set prediction, Hungarian matching, Deformable → DINO → Co-DETR  
`19` [Real-Time DETRs & ViT Backbones](https://divine-benevolence.github.io/object-detection/19_realtime_detrs_and_vit) · RT-DETR v1–v4, LW-DETR, D-FINE, DEIM/v2, RF-DETR, EdgeCrafter  
`20` [Open-Vocabulary & Grounded Detection](https://divine-benevolence.github.io/object-detection/20_open_vocabulary) · OWL-ViT/v2, GLIP, Grounding DINO, YOLO-World, YOLOE, DINO-X  
`21` [LLM-Based Detection](https://divine-benevolence.github.io/object-detection/21_llm_based_detection) · boxes as tokens, Kosmos-2 → Qwen3-VL, Florence-2, Rex-Omni

**YOLO: The Complete Treatment**

`22` [The YOLO Matrix](https://divine-benevolence.github.io/object-detection/22_yolo_matrix) · eleven orthogonal axes and the version × axis grid  
`23` [Family Tree & Lineage](https://divine-benevolence.github.io/object-detection/23_yolo_family_tree) · who built which YOLO, naming chaos, forks, licenses  
`24` [YOLOv1–v3: Founding Ideas](https://divine-benevolence.github.io/object-detection/24_yolo_v1_to_v3) · grid cells, k-means anchors, Darknet, multi-scale heads  
`25` [YOLOv4–v7 and the Forks](https://divine-benevolence.github.io/object-detection/25_yolo_v4_to_v7) · bag of freebies, CSP, YOLOv5's engineering, YOLOX, PP-YOLOE  
`26` [YOLOv8 → YOLO26 (and YOLO27)](https://divine-benevolence.github.io/object-detection/26_yolo_v8_to_yolo26) · anchor-free + DFL, PGI/GELAN, NMS-free dual assignment  
`27` [Axis 1 — Data](https://divine-benevolence.github.io/object-detection/27_yolo_data) · the YOLO label format, data.yaml, dataset sizing, class balance  
`28` [Axis 2 — Preprocessing & Augmentation](https://divine-benevolence.github.io/object-detection/28_yolo_preprocessing_augmentation) · letterbox maths, rect batches, mosaic internals, mixup  
`29` [Axis 3 — Architecture Anatomy](https://divine-benevolence.github.io/object-detection/29_yolo_architecture) · C3, C2f, C3k2, ELAN, GELAN, SPPF, C2PSA, RepConv, tensor shapes  
`30` [Axis 4 — Assignment & Loss](https://divine-benevolence.github.io/object-detection/30_yolo_assignment_and_loss) · v3 IoU, v5 cross-grid ratios, SimOTA, TAL maths, DFL derivation  
`31` [Axis 5 — Training Recipe](https://divine-benevolence.github.io/object-detection/31_yolo_training_recipe) · SGD/AdamW/MuSGD, LR schedules, warm-up, EMA, nominal batch 64  
`32` [Axis 6 — Hyperparameter Tuning](https://divine-benevolence.github.io/object-detection/32_yolo_hyperparameter_tuning) · genetic evolution, Ray Tune/Optuna, what to tune first, budgets  
`33` [Axis 7 — Metrics & Validation](https://divine-benevolence.github.io/object-detection/33_yolo_metrics_and_validation) · Ultralytics mAP vs pycocotools, val-time NMS, the fitness score  
`34` [Axis 8 — Family Performance](https://divine-benevolence.github.io/object-detection/34_yolo_family_performance) · v5u → YOLO26 (+ YOLO27 preview) on one table, Pareto fronts  
`35` [Axis 9 — Ease of Use, Ecosystem & Licensing](https://divine-benevolence.github.io/object-detection/35_yolo_ease_of_use_and_licensing) · APIs, CLIs, integrations, AGPL vs GPL vs Apache  
`36` [Axis 10 — Export & Deployment](https://divine-benevolence.github.io/object-detection/36_yolo_export_and_deployment) · ONNX, TensorRT, OpenVINO, CoreML, LiteRT, NCNN, RKNN, Hailo  
`37` [Axis 11 — Novel Optimisations](https://divine-benevolence.github.io/object-detection/37_yolo_novel_optimizations) · re-param, PGI, dual assignment, MuSGD, STAL, area attention  
`38` [YOLO Beyond Boxes](https://divine-benevolence.github.io/object-detection/38_yolo_beyond_boxes) · segmentation, pose, OBB, classification, open-vocab, tracking  
`39` [Hands-On: YOLO From Scratch](https://divine-benevolence.github.io/object-detection/39_yolo_from_scratch) · build, train and evaluate a modern YOLO on a CPU with odlab

**Training & Data Strategy**

`40` [Training Detectors in Practice](https://divine-benevolence.github.io/object-detection/40_training_in_practice) · fine-tuning vs scratch, small data, long tail, class imbalance  
`41` [Small Objects](https://divine-benevolence.github.io/object-detection/41_small_objects) · why small objects fail, P2 heads, high resolution, SAHI tiling  
`42` [Label-Efficient Learning & Distillation](https://divine-benevolence.github.io/object-detection/42_label_efficient_and_distillation) · semi-supervised teachers, auto-labelling with foundation models  
`43` [Oriented, 3D, Video & Domain Shift](https://divine-benevolence.github.io/object-detection/43_specialized_detection) · OBB maths, crowded scenes, LiDAR/BEV, video, domain adaptation

**Deployment**

`44` [Hardware & Runtimes](https://divine-benevolence.github.io/object-detection/44_hardware_and_runtimes) · GPUs, CPUs, edge NPUs, MCUs, the operator-support matrix  
`45` [Quantising & Compressing Detectors](https://divine-benevolence.github.io/object-detection/45_quantization_and_compression) · why detectors quantize worse than classifiers, sensitive layers  
`46` [Measuring Latency Honestly](https://divine-benevolence.github.io/object-detection/46_measuring_latency) · what is in "1.7 ms", pre/post-processing, batch, warm-up  
`47` [Detection in Production](https://divine-benevolence.github.io/object-detection/47_production_systems) · pipelines, per-class thresholds, calibration, monitoring

**Practice & Decisions**

`48` [Hands-On: Fine-Tune, Evaluate, Export](https://divine-benevolence.github.io/object-detection/48_handson_finetune_export) · YOLO26 vs RF-DETR on one custom dataset, evaluated and exported  
`49` [Hands-On: Zero-Shot → Edge](https://divine-benevolence.github.io/object-detection/49_handson_zero_shot_to_edge) · auto-label with YOLOE / Grounding DINO / a VLM, train a nano model  
`50` [The Debugging Playbook](https://divine-benevolence.github.io/object-detection/50_debugging_playbook) · symptom → cause → diagnostic → fix, training to deployment  
`51` [The Decision Guide](https://divine-benevolence.github.io/object-detection/51_decision_guide) · flowcharts by constraint, each ending in a concrete model + recipe  
`52` [The Frontier](https://divine-benevolence.github.io/object-detection/52_frontier) · detection as language, unified perception, test-time compute

**Interactive**

`LAB` [Interactive Labs](https://divine-benevolence.github.io/object-detection/labs) · all six labs on one page  
`MAP` [Detection Atlas](https://divine-benevolence.github.io/object-detection/atlas) · filter, sort and plot every detector in the book

**Appendices**

`A` [Glossary & Symbols](https://divine-benevolence.github.io/object-detection/appendix_a_glossary) · every term and symbol, one canonical definition each  
`B` [Math Reference](https://divine-benevolence.github.io/object-detection/appendix_b_math) · IoU gradients, focal-loss derivative, DFL optimum  
`C` [Model Index](https://divine-benevolence.github.io/object-detection/appendix_c_model_index) · every detector × params × FLOPs × AP × latency × license  
`D` [Dataset Index](https://divine-benevolence.github.io/object-detection/appendix_d_datasets) · every dataset × size × classes × domain × license  
`E` [Hardware & Export Matrix](https://divine-benevolence.github.io/object-detection/appendix_e_hardware_export_matrix) · runtime × operator support × precision × NMS × known traps  
`F` [Bibliography](https://divine-benevolence.github.io/object-detection/appendix_f_bibliography) · reading list by theme, with a suggested order  
`G` [Question Bank](https://divine-benevolence.github.io/object-detection/appendix_g_question_bank) · 120 self-test and interview questions with answers

</details>

---

<details>
<summary><kbd>VECTORIZATION</kbd> &nbsp;·&nbsp; 32 chapters &nbsp;<a href="https://divine-benevolence.github.io/vectorization/">↗</a></summary>
<br>

One lane to ten thousand — SIMD, batching, vmap, GPUs and matrix engines

**Orientation**

`00` [Why Think About Vectorization?](https://divine-benevolence.github.io/vectorization/00_why_vectorization) · unused lanes (14.4×), energy spent deciding, interpreter overhead (834×)  
`01` [The Whole Field on One Page](https://divine-benevolence.github.io/vectorization/01_grand_overview) · vectorization stack as a building, the six questions  
`02` [A Field Guide to Vectorizable Workloads](https://divine-benevolence.github.io/vectorization/02_domains) · ten loop species across 14 domains, batching across instances

**The Mental Model**

`03` [Lanes, Registers & the SIMD Contract](https://divine-benevolence.github.io/vectorization/03_lanes_and_registers) · V = w/e, the four promises of SIMD, eight instruction families  
`04` [Seeing Vectors: A Visual Grammar](https://divine-benevolence.github.io/vectorization/04_seeing_vectors) · seven drawings, from register strips to rooflines  
`05` [From Cray-1 to Tensor Cores](https://divine-benevolence.github.io/vectorization/05_history) · fifty years of vector machines and the arguments that recur

**Legality & Profitability**

`06` [Dependences & Aliasing](https://divine-benevolence.github.io/vectorization/06_dependences) · d ≤ 0 or d ≥ V rule, aliasing, NumPy's copy semantics  
`07` [Memory Is the Real Vector](https://divine-benevolence.github.io/vectorization/07_memory_layout) · cache lines, stride, AoS vs SoA, tensor layouts, coalescing  
`08` [Masks, Predication, Divergence & Tails](https://divine-benevolence.github.io/vectorization/08_control_flow) · if-conversion, safe speculation, masking across ISAs  
`09` [Is It Worth It? Roofline, Amdahl & Real Ceilings](https://divine-benevolence.github.io/vectorization/09_profitability) · a measured roofline, the scalar ridge point, Amdahl, latency chains

**The Toolbox**

`10` [The Technique Catalogue](https://divine-benevolence.github.io/vectorization/10_technique_catalogue) · 44 techniques as a periodic table, parallel scan, histograms  
`11` [Array Programming: NumPy, PyTorch & einsum](https://divine-benevolence.github.io/vectorization/11_array_programming) · per-call cost model, np.vectorize exposed, broadcasting, einsum  
`12` [Automatic Batching: vmap, jit & Friends](https://divine-benevolence.github.io/vectorization/12_vmap) · batching rules on real jaxprs, GEMV → GEMM, what vmap cannot batch  
`13` [Compiler Auto-Vectorization](https://divine-benevolence.github.io/vectorization/13_auto_vectorization) · vectorizer's six steps, real gcc/clang remarks  
`14` [Explicit SIMD: Intrinsics, Libraries & SPMD](https://divine-benevolence.github.io/vectorization/14_explicit_simd) · intrinsics, measured accumulators, SVE, RISC-V V, Highway, ISPC

**Accelerators & Silicon**

`15` [GPUs: SIMT, Warps & Tiles](https://divine-benevolence.github.io/vectorization/15_gpus_simt) · warps as vectors, coalescing, shuffles, tensor cores, Triton  
`16` [Matrix Engines: Systolic Arrays, Tensor Cores, AMX & SME](https://divine-benevolence.github.io/vectorization/16_matrix_engines) · operand reuse, systolic dataflows, AMX measured at 13× AVX-512  
`17` [The Architect's View: Designing Vector Hardware](https://divine-benevolence.github.io/vectorization/17_architects_view) · what grows with width, length-agnostic ISAs, datatypes as area

**ML Systems**

`18` [Vectorizing ML Kernels](https://divine-benevolence.github.io/vectorization/18_ml_kernels) · vectorized exp, online softmax, Welford, GEMM microkernel, FlashAttention  
`19` [Batching: Vectorization at System Scale](https://divine-benevolence.github.io/vectorization/19_batching_systems) · batch size is arithmetic intensity, continuous batching

**Practice & Thinking**

`20` [Hands-On: One Kernel, Eight Rungs](https://divine-benevolence.github.io/vectorization/20_handson_ladder) · pairwise distances from Python to AVX-512, measured  
`21` [The Debugging & Profiling Playbook](https://divine-benevolence.github.io/vectorization/21_debugging_playbook) · four symptoms, triage tables, a profiler-free "did it vectorize?" check  
`22` [Questions Worth Pondering & The Decision Guide](https://divine-benevolence.github.io/vectorization/22_questions_worth_pondering) · forty questions on seven cork boards, first moves by starting point  
`23` [Where to Go Next](https://divine-benevolence.github.io/vectorization/23_where_next) · a metro map into quantization, compilers, GPUs, silicon, serving

**Interactive**

`LAB` [Interactive Labs](https://divine-benevolence.github.io/vectorization/labs) · all ten labs on one page  
`MAP` [Vector ISA Atlas](https://divine-benevolence.github.io/vectorization/atlas) · every vector ISA and matrix engine from the Cray-1 to Ironwood

**Appendices**

`A` [Glossary & Symbols](https://divine-benevolence.github.io/vectorization/appendix_a_glossary) · every term and symbol, one definition each  
`B` [Math Reference](https://divine-benevolence.github.io/vectorization/appendix_b_math) · every formula with its numerical check  
`C` [Technique Index](https://divine-benevolence.github.io/vectorization/appendix_c_technique_index) · 44 techniques × legality × payoff × failure mode  
`D` [Hardware Matrix](https://divine-benevolence.github.io/vectorization/appendix_d_hardware_matrix) · ISA × width × masking × gather × ML types  
`E` [Bibliography](https://divine-benevolence.github.io/vectorization/appendix_e_bibliography) · reading list by theme, with a suggested order  
`F` [Question Bank](https://divine-benevolence.github.io/vectorization/appendix_f_question_bank) · sixty self-test and interview questions keyed to chapters

</details>

---

<details>
<summary><kbd>PROGRAMMING</kbd> &nbsp;·&nbsp; 29 chapters &nbsp;<a href="https://divine-benevolence.github.io/programming/">↗</a></summary>
<br>

Bytecode to dynamic programming — Python internals, metaprogramming, algorithms

**Orientation**

`00` [The Whole Subject on One Page](https://divine-benevolence.github.io/programming/00_grand_overview) · execution, expression, technique — programs and solutions are data

**How Python Executes**

`01` [From Source to Bytecode](https://divine-benevolence.github.io/programming/01_from_source_to_bytecode) · tokens → PEG parser → AST → symtable → bytecode → the evaluation loop  
`02` [Objects, Names & Memory](https://divine-benevolence.github.io/programming/02_objects_names_and_memory) · names are bindings, aliasing, is vs ==, refcounting  
`03` [Scope, Closures & Binding](https://divine-benevolence.github.io/programming/03_scope_closures_and_binding) · LEGB decided at compile time, UnboundLocalError, cells, nonlocal  
`04` [The Data Model & Attribute Lookup](https://divine-benevolence.github.io/programming/04_the_data_model_and_attribute_lookup) · the exact obj.attr algorithm, C3 linearization, super(), hashing  
`05` [Iterators, Generators & Coroutines](https://divine-benevolence.github.io/programming/05_iterators_generators_and_coroutines) · for desugared, generators as suspended frames, send/yield from

**Paradigms**

`06` [Functional Programming](https://divine-benevolence.github.io/programming/06_functional_programming) · purity, higher-order functions, functools, immutability  
`07` [Types & Static Typing](https://divine-benevolence.github.io/programming/07_types_and_static_typing) · gradual, nominal vs structural, PEP 695 generics, variance derived  
`08` [Concurrency & Parallelism](https://divine-benevolence.github.io/programming/08_concurrency_and_parallelism) · what the GIL protects, threads vs processes, asyncio, free-threading

**Metaprogramming**

`09` [Decorators](https://divine-benevolence.github.io/programming/09_decorators) · the metaprogramming ladder, wraps, factories, ParamSpec typing  
`10` [Descriptors](https://divine-benevolence.github.io/programming/10_descriptors) · how methods bind, property/classmethod rebuilt, __set_name__  
`11` [Metaclasses & Class Creation](https://divine-benevolence.github.io/programming/11_metaclasses_and_class_creation) · class statement desugared, __prepare__, __init_subclass__ first  
`12` [Introspection, AST & Code Generation](https://divine-benevolence.github.io/programming/12_introspection_ast_and_codegen) · inspect, AST transforms, exec scoping, import hooks

**Algorithmic Techniques**

`13` [Complexity & Cost Models](https://divine-benevolence.github.io/programming/13_complexity_and_cost_models) · asymptotics done right, amortized analysis, a measured cost model  
`14` [Recursion & Divide and Conquer](https://divine-benevolence.github.io/programming/14_recursion_and_divide_and_conquer) · recursion as induction, the master theorem, merge sort  
`15` [Dynamic Programming I — Foundations](https://divine-benevolence.github.io/programming/15_dynamic_programming_foundations) · seven-field DP recipe, memoization vs tabulation, coin change  
`16` [Dynamic Programming II — Patterns](https://divine-benevolence.github.io/programming/16_dynamic_programming_patterns) · interval, LIS in O(n log n), edit distance, bitmask; Viterbi, CTC, DTW  
`17` [Greedy Algorithms](https://divine-benevolence.github.io/programming/17_greedy_algorithms) · greedy-choice property, exchange arguments, interval scheduling  
`18` [Graph Algorithms](https://divine-benevolence.github.io/programming/18_graph_algorithms) · BFS/DFS, topological sort, Dijkstra, Bellman–Ford, union-find, MST  
`19` [Data Structure Internals](https://divine-benevolence.github.io/programming/19_data_structure_internals) · CPython's list, dict, set, deque, heapq from the source  
`20` [Bit Manipulation](https://divine-benevolence.github.io/programming/20_bit_manipulation) · two’s complement, lowbit tricks, subset enumeration, IEEE-754

**Performance**

`21` [Profiling & Optimization](https://divine-benevolence.github.io/programming/21_profiling_and_optimization) · timeit, cProfile, sampling profilers, tracemalloc  
`22` [Beyond Python](https://divine-benevolence.github.io/programming/22_beyond_python) · ctypes, Cython, Numba, mypyc, pybind11/nanobind, PyO3

**Synthesis**

`23` [The Problem-Solving Playbook](https://divine-benevolence.github.io/programming/23_problem_solving_playbook) · from constraints to technique, brute → memo → table → optimize

**Appendices**

`A` [Glossary](https://divine-benevolence.github.io/programming/appendix_a_glossary) · every term, one canonical definition  
`B` [Complexity Reference](https://divine-benevolence.github.io/programming/appendix_b_complexity_reference) · cost of every built-in operation used in the book  
`C` [DP Catalogue](https://divine-benevolence.github.io/programming/appendix_c_dp_catalogue) · every DP problem: state, transition, complexity, chapter  
`D` [Python Version Matrix](https://divine-benevolence.github.io/programming/appendix_d_python_versions) · every version-gated feature, 3.8 → 3.15  
`E` [Bibliography](https://divine-benevolence.github.io/programming/appendix_e_bibliography) · books, PEPs, source files, and a reading order

</details>

---

<details>
<summary><kbd>QUANTIZATION</kbd> &nbsp;·&nbsp; 55 chapters &nbsp;<a href="https://divine-benevolence.github.io/quantization/">↗</a></summary>
<br>

The affine map to the accelerator — PTQ, QAT, GPTQ, AWQ, FP4, GGUF and kernels

**Orientation**

`00` [The Whole Field on One Page](https://divine-benevolence.github.io/quantization/00_grand_overview) · the six independent axes of every quantization decision

**Foundations**

`01` [Hardware & the Q/DQ Contract](https://divine-benevolence.github.io/quantization/01_hardware_and_the_qdq_contract) · what accelerators execute, when Q/DQ nodes are free, requantization  
`02` [Number Formats & Bit Layouts](https://divine-benevolence.github.io/quantization/02_number_formats) · FP32 → FP4, INT8 → ternary, NF4, MXFP4, NVFP4  
`03` [The Quantization Formula, Derived](https://divine-benevolence.github.io/quantization/03_the_quantization_formula) · affine vs symmetric, rounding vs clipping, SQNR, integer-only inference  
`04` [Granularity](https://divine-benevolence.github.io/quantization/04_granularity) · per-tensor → channel → group → block → token, and what each costs  
`05` [Q/DQ in the Graph](https://divine-benevolence.github.io/quantization/05_graph_representation) · fake vs real quant, ONNX QDQ, BN folding, residual scale sharing  
`06` [Calibration](https://divine-benevolence.github.io/quantization/06_calibration) · min-max, percentile, KL, MSE, Hessian-weighted — and when each fails  
`07` [Choosing the Targets](https://divine-benevolence.github.io/quantization/07_what_to_quantize) · weights, activations, KV cache, gradients — what each buys you

**Methods & Regimes**

`08` [Beyond PTQ vs QAT](https://divine-benevolence.github.io/quantization/08_method_taxonomy) · the six axes people miss  
`09` [Dynamic vs Static](https://divine-benevolence.github.io/quantization/09_dynamic_vs_static) · runtime ranges: cheap for LLM decode, costly for CNN latency  
`10` [Data-Free & Zero-Shot](https://divine-benevolence.github.io/quantization/10_data_free_quantization) · cross-layer equalization, bias correction, ZeroQ, HQQ  
`11` [Layer-wise Reconstruction PTQ](https://divine-benevolence.github.io/quantization/11_reconstruction_ptq) · AdaRound, BRECQ, QDrop, OBQ — learned rounding  
`12` [QAT Foundations](https://divine-benevolence.github.io/quantization/12_qat_foundations) · STE and its bias, LSQ, PACT, BN handling, recipes that converge  
`13` [Quantization-Aware Distillation](https://divine-benevolence.github.io/quantization/13_quantization_aware_distillation) · quantized student, full-precision teacher  
`14` [Mixed Precision & Bit Allocation](https://divine-benevolence.github.io/quantization/14_mixed_precision_search) · sensitivity, HAWQ, HAQ, Pareto frontiers  
`15` [The Outlier Problem](https://divine-benevolence.github.io/quantization/15_outliers) · why outliers exist and the four fixes: clip, isolate, equalize, rotate  
`16` [Non-Uniform & Codebook](https://divine-benevolence.github.io/quantization/16_nonuniform_and_codebook) · k-means, VQ/PQ, AQLM, QuIP# lattices, NF4

**CNNs & Vision**

`17` [What Breaks in a ConvNet](https://divine-benevolence.github.io/quantization/17_cnn_quantization_anatomy) · depthwise convs, SE blocks, residual requant, first/last layers  
`18` [CNN PTQ Recipes](https://divine-benevolence.github.io/quantization/18_cnn_ptq_practice) · the canonical config and the escalation ladder  
`19` [CNN QAT Recipes](https://divine-benevolence.github.io/quantization/19_cnn_qat_practice) · epoch budgets, observer/BN freezing, recovering MobileNetV3  
`20` [Detection & Dense Prediction](https://divine-benevolence.github.io/quantization/20_detection_and_dense_prediction) · why detectors quantize worse than classifiers  
`21` [Quantizing Vision Transformers](https://divine-benevolence.github.io/quantization/21_vision_transformers) · post-LayerNorm and post-Softmax distributions

**LLM Quantization**

`22` [Why LLMs Are Different](https://divine-benevolence.github.io/quantization/22_why_llms_differ) · memory-bound decode and the roofline argument  
`23` [Weight-Only Baselines](https://divine-benevolence.github.io/quantization/23_weight_only_baselines) · LLM.int8(), NF4, HQQ, Quanto, TorchAO  
`24` [GPTQ](https://divine-benevolence.github.io/quantization/24_gptq) · OBS → OBC → GPTQ derived, act-order, group size, damping  
`25` [AWQ](https://divine-benevolence.github.io/quantization/25_awq) · activation-aware salience and the scale search  
`26` [SmoothQuant](https://divine-benevolence.github.io/quantization/26_smoothquant) · the α migration rule, folding into LayerNorm  
`27` [Rotation & Incoherence](https://divine-benevolence.github.io/quantization/27_rotation_methods) · QuaRot, SpinQuant, FlatQuant, DuQuant  
`28` [W4A8 & Full-Stack Schemes](https://divine-benevolence.github.io/quantization/28_w4a8_and_fullstack) · QServe, Atom, OmniQuant — cheap dequantization  
`29` [FP8 & FP4](https://divine-benevolence.github.io/quantization/29_fp8_and_fp4) · E4M3/E5M2 recipes, NVFP4 vs MXFP4  
`30` [2-Bit and Below](https://divine-benevolence.github.io/quantization/30_extreme_low_bit) · QuIP#, AQLM, BitNet b1.58 — and where quality collapses  
`31` [KV-Cache Quantization](https://divine-benevolence.github.io/quantization/31_kv_cache_quantization) · KIVI, KVQuant, FP8 KV, PagedAttention interaction  
`32` [Fine-Tuning Quantized Models](https://divine-benevolence.github.io/quantization/32_quantized_finetuning) · QLoRA, LoftQ, QA-LoRA and the merge-time trap  
`33` [MoE, SSMs & Multimodal](https://divine-benevolence.github.io/quantization/33_moe_ssm_multimodal) · per-expert scales, router precision, Mamba  
`34` [Do LLM Methods Work on CNNs?](https://divine-benevolence.github.io/quantization/34_cross_pollination) · what transfers, what doesn’t, and the recipe

**Formats**

`35` [GGUF I — Container & Blocks](https://divine-benevolence.github.io/quantization/35_gguf_part1) · block-based layouts, Q4_0 … Q8_0 byte by byte  
`36` [GGUF II — K-Quants & I-Quants](https://divine-benevolence.github.io/quantization/36_gguf_part2) · superblocks, IQ codebooks, imatrix, the selection table  
`37` [Every Other Format](https://divine-benevolence.github.io/quantization/37_other_formats) · compressed-tensors, EXL2/3, ONNX, TFLite, MLX, CoreML

**Frameworks & Kernels**

`38` [PyTorch Quantization](https://divine-benevolence.github.io/quantization/38_pytorch_quantization) · eager → FX → PT2E, observers, TorchAO  
`39` [Vendor & Edge Toolchains](https://divine-benevolence.github.io/quantization/39_deployment_toolchains) · TensorRT, ORT, OpenVINO, QNN, Hailo, CoreML  
`40` [LLM Serving Stacks](https://divine-benevolence.github.io/quantization/40_llm_serving_stacks) · vLLM, SGLang, TensorRT-LLM, llama.cpp — which format runs where  
`41` [How a Quantized Matmul Runs](https://divine-benevolence.github.io/quantization/41_quantized_kernels) · dp4a, Marlin/Machete, dequant-fused GEMV

**Practice**

`42` [Hands-On: Quantizing a CNN](https://divine-benevolence.github.io/quantization/42_handson_cnn_ptq) · calibrators from scratch, MobileNetV2 fails and recovers  
`43` [Hands-On: Export & Deploy](https://divine-benevolence.github.io/quantization/43_handson_export_and_deploy) · PT2E → ONNX QDQ → ORT and TensorRT INT8  
`44` [Hands-On: QAT From Scratch](https://divine-benevolence.github.io/quantization/44_handson_qat) · an STE function and LSQ quantizer by hand  
`45` [Hands-On: Quantizing an LLM](https://divine-benevolence.github.io/quantization/45_handson_llm) · GPTQ, AWQ, SmoothQuant, FP8 served on vLLM  
`46` [Hands-On: GGUF End to End](https://divine-benevolence.github.io/quantization/46_handson_gguf) · convert → imatrix → quantize → perplexity  
`47` [The Debugging Playbook](https://divine-benevolence.github.io/quantization/47_debugging_playbook) · symptom → cause → diagnostic → fix  
`48` [Evaluating Honestly](https://divine-benevolence.github.io/quantization/48_evaluating_quantized_models) · KL to the FP model, latency, energy, misleading comparisons  
`49` [The Decision Guide](https://divine-benevolence.github.io/quantization/49_decision_guide) · flowcharts that end in a concrete recipe

**Appendices**

`A` [Glossary & Symbols](https://divine-benevolence.github.io/quantization/appendix_a_glossary) · every term and symbol, one definition each  
`B` [Math Reference](https://divine-benevolence.github.io/quantization/appendix_b_math) · MSE-optimal scale, KL objective, OBS update, STE bias  
`C` [Method Index](https://divine-benevolence.github.io/quantization/appendix_c_method_index) · every method × year × bits × granularity × tooling  
`D` [Hardware Capability Matrix](https://divine-benevolence.github.io/quantization/appendix_d_hardware_matrix) · accelerator × precisions × accumulator × toolchain  
`E` [Bibliography](https://divine-benevolence.github.io/quantization/appendix_e_bibliography) · the reading list by theme

</details>

---

<details>
<summary><kbd>MODEL OPTIMIZATION</kbd> &nbsp;·&nbsp; 26 chapters &nbsp;<a href="https://divine-benevolence.github.io/model-optimization/">↗</a></summary>
<br>

Ninety-nine ways to make a network smaller, faster and cheaper — formats to silicon

**Foundations**

`01` [The Optimization Landscape](https://divine-benevolence.github.io/model-optimization/01_landscape) · which of memory, latency, throughput or energy binds  
`02` [Number Formats](https://divine-benevolence.github.io/model-optimization/02_number_formats) · FP32 to FP4, block floating point, OCP MX, NVFP4  
`03` [Quantization Fundamentals](https://divine-benevolence.github.io/model-optimization/03_quantization_fundamentals) · the affine map, 6 dB per bit, granularity, integer GEMM  
`04` [Calibration & Range Estimation](https://divine-benevolence.github.io/model-optimization/04_calibration) · observers, percentile, KL, MSE search, ACIQ  
`05` [Arbitrary Bit-Width Quantization](https://divine-benevolence.github.io/model-optimization/05_arbitrary_bitwidth) · 3/5/6-bit packing, ExMy, bit-serial, Matryoshka

**Post-Training Quantization**

`06` [Classic PTQ](https://divine-benevolence.github.io/model-optimization/06_classic_ptq) · equalize, correct, round — CLE, AdaRound, BRECQ  
`07` [LLM Weight-Only PTQ](https://divine-benevolence.github.io/model-optimization/07_llm_weight_only) · GPTQ implemented, AWQ, QuIP#, QTIP, GGUF, EXL3  
`08` [Outliers, Rotations & W4A4](https://divine-benevolence.github.io/model-optimization/08_outliers_and_w4a4) · SmoothQuant, SpinQuant, QuaRot, NVFP4 on Blackwell  
`09` [Mixed Precision & Sensitivity](https://divine-benevolence.github.io/model-optimization/09_mixed_precision) · HAWQ, HAQ, bits as a knapsack

**Training-Aware Compression**

`10` [Quantization-Aware Training](https://divine-benevolence.github.io/model-optimization/10_qat) · STE, LSQ, PACT, ParetoQ, BitNet b1.58  
`11` [Knowledge Distillation & QAD](https://divine-benevolence.github.io/model-optimization/11_distillation) · logit and feature KD, on-policy distillation, QAD  
`12` [LoRA, QLoRA & Variants](https://divine-benevolence.github.io/model-optimization/12_lora_peft) · NF4 bases, DoRA, LoftQ, merging without breaking

**Sparsity & Pruning**

`13` [Sparsity Patterns](https://divine-benevolence.github.io/model-optimization/13_sparsity) · 2:4 sparse tensor cores, activation and contextual sparsity  
`14` [Pruning](https://divine-benevolence.github.io/model-optimization/14_pruning) · SparseGPT implemented, Wanda, Minitron, MoE expert pruning

**Architecture**

`15` [Low-Rank, Clustering & Palettization](https://divine-benevolence.github.io/model-optimization/15_low_rank_and_sharing) · SVD-LLM, SVDQuant, Deep Compression  
`16` [Reparameterization, Compact Blocks & NAS](https://divine-benevolence.github.io/model-optimization/16_compact_architectures) · RepVGG, MobileOne, Once-for-All  
`17` [Dynamic Inference](https://divine-benevolence.github.io/model-optimization/17_dynamic_inference) · early exit, token merging, EAGLE-3, KV eviction

**Compilers & Hardware**

`18` [Graph Optimization & Compilers](https://divine-benevolence.github.io/model-optimization/18_graph_optimization) · fusion, layout, memory planning, a toy compiler  
`19` [Dataflow vs NPU Processing](https://divine-benevolence.github.io/model-optimization/19_dataflow_vs_npu) · systolic overlays vs spatial dataflow, FPGAs, wafer-scale

**Practice**

`20` [Stacking Techniques](https://divine-benevolence.github.io/model-optimization/20_stacking) · ordering rules, compatibility matrix, 14 recipes  
`21` [Toolkits & Workflows](https://divine-benevolence.github.io/model-optimization/21_toolkits) · ModelOpt, llm-compressor, torchao, NNCF, AIMET  
`22` [Evaluating & Debugging](https://divine-benevolence.github.io/model-optimization/22_evaluation_debugging) · KL and flip rates, honest comparisons, SQNR sweeps

**Instruments**

`T` [The Table of 99 Techniques](https://divine-benevolence.github.io/model-optimization/atlas) · filter every technique by data, model, hardware, risk  
`F` [Technique Finder](https://divine-benevolence.github.io/model-optimization/finder) · five questions in, an ordered recipe out  
`L` [The Bench](https://divine-benevolence.github.io/model-optimization/labs) · all eleven interactive labs  
`G` [Glossary](https://divine-benevolence.github.io/model-optimization/glossary) · every term, linked to the chapter that develops it

</details>

---

<details>
<summary><kbd>HARDWARE ENGINEERING</kbd> &nbsp;·&nbsp; 22 chapters &nbsp;<a href="https://divine-benevolence.github.io/hardware/">↗</a></summary>
<br>

Chip design for ML engineers — RTL, gate count, SRAM, bit-exactness, CoWoS and dataflow, decoded

**Orientation**

`01` [The Room: Who Builds a Chip](https://divine-benevolence.github.io/hardware/01_the_room) · who owns what in an ML-ASIC review, the milestones, a map of the jargon  
`02` [The Abstraction Ladder](https://divine-benevolence.github.io/hardware/02_abstraction_ladder) · PyTorch to polygons in seven rungs, from FP32 to GDSII

**Describing Hardware**

`03` [Verilog & RTL for ML Engineers](https://divine-benevolence.github.io/hardware/03_verilog_and_rtl) · registers plus logic, a MAC simulated cycle by cycle  
`04` [Clocks, Registers & Pipelines](https://divine-benevolence.github.io/hardware/04_clocks_registers_pipelines) · the critical path, setup and hold, pipelining, clock domains  
`05` [Three Ways to Write RTL](https://divine-benevolence.github.io/hardware/05_hand_hls_generators) · manual design, C-to-RTL HLS, generators and compiler-generated RTL  
`06` [FPGAs: Hardware You Can Rewire](https://divine-benevolence.github.io/hardware/06_fpgas) · LUTs, DSP slices, one MAC mapped two ways, the FPGA–ASIC gap

**The Physical Budget**

`07` [Gate Count & Area](https://divine-benevolence.github.io/hardware/07_gate_count_and_area) · gate equivalents measured with Yosys, multipliers grow with bits²  
`08` [Memory on the Die](https://divine-benevolence.github.io/hardware/08_memory_on_the_die) · flip-flops vs SRAM, register files, ROM, OTP, eFuse, mm² per MiB  
`09` [Anatomy of an ML Accelerator](https://divine-benevolence.github.io/hardware/09_accelerator_anatomy) · MAC arrays, dataflows, line buffers, post-processing  
`10` [PPA & Die Economics](https://divine-benevolence.github.io/hardware/10_ppa_and_die_economics) · power, performance, area — and why 2× the die costs more than 2×

**Bit-Exactness**

`11` [Fixed-Point the Way Silicon Does It](https://divine-benevolence.github.io/hardware/11_fixed_point) · Q formats, rounding modes, saturation, gemmlowp requantization  
`12` [The Four Models](https://divine-benevolence.github.io/hardware/12_the_four_models) · reference, QM, fixed-point kernel, RTL — compared bit for bit  
`13` [Comparing Models & Random Tensors](https://divine-benevolence.github.io/hardware/13_comparing_models) · layer vs model level, RRMSE, uniform in, Gaussian out

**Proving It Works**

`14` [Simulators, Emulators & Prototypes](https://divine-benevolence.github.io/hardware/14_simulators_and_emulators) · event-driven, Verilator, SystemC, Palladium, HAPS  
`15` [Verification for ML Accelerators](https://divine-benevolence.github.io/hardware/15_verification) · self-checking testbenches, cocotb, coverage, formal

**From Die to System**

`16` [SoC, SiP, Chiplets & CoWoS](https://divine-benevolence.github.io/hardware/16_soc_sip_cowos) · the AP, interposers, HBM4, UCIe, chiplet economics  
`17` [Compiler Mode vs Non-Compiler Mode](https://divine-benevolence.github.io/hardware/17_compiler_modes) · tiling, command streams, register tables — who writes them

**Architecture & Co-design**

`18` [Beyond von Neumann: The Zoo](https://divine-benevolence.github.io/hardware/18_architecture_zoo) · systolic, spatial dataflow, CGRA, PIM, analog CIM, wafer-scale  
`19` [Co-Design: Your Quantizer Is a Hardware Spec](https://divine-benevolence.github.io/hardware/19_codesign) · pricing every quantizer knob in gates, SRAM and cycles

**Instruments**

`P` [The Phrasebook](https://divine-benevolence.github.io/hardware/phrasebook) · 129 meeting terms, each with its nearest ML-world idea  
`L` [The Bench](https://divine-benevolence.github.io/hardware/labs) · all sixteen interactive labs  
`R` [Sources & Further Reading](https://divine-benevolence.github.io/hardware/sources) · every repository, book, paper and standard behind the guide

</details>

---

<details>
<summary><kbd>MACHINE LEARNING</kbd> &nbsp;·&nbsp; 14 chapters &nbsp;<a href="https://divine-benevolence.github.io/machine-learning/">↗</a></summary>
<br>

Statistical learning, ISLP-style — regression and resampling to trees, SVMs and deep nets

**Foundations**

`01` [Introduction](https://divine-benevolence.github.io/machine-learning/01_introduction) · what statistical learning is and the data sets used throughout  
`02` [Statistical Learning](https://divine-benevolence.github.io/machine-learning/02_statistical_learning) · prediction vs inference, bias–variance, flexibility  
`03` [Linear Regression](https://divine-benevolence.github.io/machine-learning/03_linear_regression) · least squares, inference on coefficients, interactions  
`04` [Classification](https://divine-benevolence.github.io/machine-learning/04_classification) · logistic regression, LDA, QDA, naive Bayes, KNN  
`05` [Resampling Methods](https://divine-benevolence.github.io/machine-learning/05_resampling) · cross-validation and the bootstrap

**Beyond Least Squares**

`06` [Model Selection & Regularization](https://divine-benevolence.github.io/machine-learning/06_model_selection) · subset selection, ridge, lasso, PCR, PLS  
`07` [Moving Beyond Linearity](https://divine-benevolence.github.io/machine-learning/07_beyond_linearity) · polynomials, splines, local regression, GAMs  
`08` [Tree-Based Methods](https://divine-benevolence.github.io/machine-learning/08_tree_based_methods) · trees, bagging, random forests, boosting, BART  
`09` [Support Vector Machines](https://divine-benevolence.github.io/machine-learning/09_support_vector_machines) · maximal margin, soft margins, kernels  
`10` [Deep Learning](https://divine-benevolence.github.io/machine-learning/10_deep_learning) · MLPs, CNNs, RNNs, when to use them

**Further Topics**

`11` [Survival Analysis](https://divine-benevolence.github.io/machine-learning/11_survival_analysis) · censoring, Kaplan–Meier, Cox proportional hazards  
`12` [Unsupervised Learning](https://divine-benevolence.github.io/machine-learning/12_unsupervised_learning) · PCA, matrix completion, k-means, hierarchical clustering  
`13` [Multiple Testing](https://divine-benevolence.github.io/machine-learning/13_multiple_testing) · FWER, FDR, Benjamini–Hochberg, permutation tests

**Interactive**

`MAP` [The Concept Map](https://divine-benevolence.github.io/machine-learning/map) · every concept in the book on one map

</details>

---

<details>
<summary><kbd>MATHEMATICS</kbd> &nbsp;·&nbsp; 37 chapters &nbsp;<a href="https://divine-benevolence.github.io/math/">↗</a></summary>
<br>

Kreyszig in one-page chapters — and the math behind modern AI

**A · Ordinary Differential Equations**

`01` [First-Order ODEs](https://divine-benevolence.github.io/math/chapters/part-a-odes/01-first-order-odes) · slope fields; the logistic curve is the sigmoid  
`02` [Second-Order Linear ODEs](https://divine-benevolence.github.io/math/chapters/part-a-odes/02-second-order-linear-odes) · springs, RLC circuits; momentum as a damped spring  
`03` [Higher-Order Linear ODEs](https://divine-benevolence.github.io/math/chapters/part-a-odes/03-higher-order-linear-odes) · characteristic roots decide grow, decay or oscillate  
`04` [Systems of ODEs · Phase Plane](https://divine-benevolence.github.io/math/chapters/part-a-odes/04-systems-phase-plane) · trace and determinant classify a system’s fate  
`05` [Series Solutions · Special Functions](https://divine-benevolence.github.io/math/chapters/part-a-odes/05-series-solutions-special-functions) · Legendre and Bessel: drums, antennas  
`06` [Laplace Transforms](https://divine-benevolence.github.io/math/chapters/part-a-odes/06-laplace-transforms) · calculus into algebra; steps, impulses, convolution

**B · Linear Algebra · Vector Calculus**

`07` [Matrices, Vectors & Linear Systems](https://divine-benevolence.github.io/math/chapters/part-b-linear-algebra-vector-calculus/07-linear-algebra-matrices-systems) · rank decides the fate of Ax = b  
`08` [Matrix Eigenvalue Problems](https://divine-benevolence.github.io/math/chapters/part-b-linear-algebra-vector-calculus/08-eigenvalue-problems) · PageRank, PCA, Hessians  
`09` [Grad, Div, Curl](https://divine-benevolence.github.io/math/chapters/part-b-linear-algebra-vector-calculus/09-vector-differential-calculus) · slope, outflow and swirl; backprop computes ∇L  
`10` [Integral Theorems](https://divine-benevolence.github.io/math/chapters/part-b-linear-algebra-vector-calculus/10-vector-integral-calculus) · Green, Gauss and Stokes are one theorem

**C · Fourier Analysis · PDEs**

`11` [Fourier Analysis](https://divine-benevolence.github.io/math/chapters/part-c-fourier-pdes/11-fourier-analysis) · FFT, JPEG, positional encodings  
`12` [Partial Differential Equations](https://divine-benevolence.github.io/math/chapters/part-c-fourier-pdes/12-partial-differential-equations) · waves and heat; heat reappears in diffusion models

**D · Complex Analysis**

`13` [Complex Numbers & Functions](https://divine-benevolence.github.io/math/chapters/part-d-complex-analysis/13-complex-numbers-functions) · multiplication is rotation; Cauchy–Riemann; RoPE  
`14` [Complex Integration](https://divine-benevolence.github.io/math/chapters/part-d-complex-analysis/14-complex-integration) · Cauchy’s formula: the boundary decides the inside  
`15` [Power Series · Taylor Series](https://divine-benevolence.github.io/math/chapters/part-d-complex-analysis/15-power-series-taylor-series) · radius of convergence = distance to the nearest pole  
`16` [Laurent Series · Residues](https://divine-benevolence.github.io/math/chapters/part-d-complex-analysis/16-laurent-series-residue-integration) · hard real integrals by summing residues  
`17` [Conformal Mapping](https://divine-benevolence.github.io/math/chapters/part-d-complex-analysis/17-conformal-mapping) · Joukowski airfoils, Smith charts  
`18` [Potential Theory](https://divine-benevolence.github.io/math/chapters/part-d-complex-analysis/18-complex-analysis-potential-theory) · electrostatics, heat and flow from one potential

**E · Numerics**

`19` [Numerics in General](https://divine-benevolence.github.io/math/chapters/part-e-numerics/19-numerics-in-general) · floating point, Newton, splines; stable softmax  
`20` [Numeric Linear Algebra](https://divine-benevolence.github.io/math/chapters/part-e-numerics/20-numeric-linear-algebra) · LU, condition numbers, least squares, power method  
`21` [Numerics for ODEs & PDEs](https://divine-benevolence.github.io/math/chapters/part-e-numerics/21-numerics-odes-pdes) · stability and stiffness; samplers are ODE solvers

**F · Optimization · Graphs**

`22` [Optimization · Linear Programming](https://divine-benevolence.github.io/math/chapters/part-f-optimization-graphs/22-optimization-linear-programming) · steepest descent zig-zags; LP optima sit at vertices  
`23` [Graphs · Combinatorial Optimization](https://divine-benevolence.github.io/math/chapters/part-f-optimization-graphs/23-graphs-combinatorial-optimization) · Dijkstra, spanning trees, max-flow, Bellman

**G · Probability · Statistics**

`24` [Data Analysis · Probability](https://divine-benevolence.github.io/math/chapters/part-g-probability-statistics/24-data-analysis-probability) · Bayes, distributions, the CLT, initialisation  
`25` [Mathematical Statistics](https://divine-benevolence.github.io/math/chapters/part-g-probability-statistics/25-mathematical-statistics) · estimation, tests, regression; benchmark error bars

**H · Math for AI**

`26` [Matrix Calculus & Autodiff](https://divine-benevolence.github.io/math/chapters/part-h-math-for-ai/26-matrix-calculus-autodiff) · Jacobians; backprop is the chain rule on a graph  
`27` [Optimization for ML](https://divine-benevolence.github.io/math/chapters/part-h-math-for-ai/27-optimization-for-ml) · SGD → Adam, KKT, schedules  
`28` [Information Theory](https://divine-benevolence.github.io/math/chapters/part-h-math-for-ai/28-information-theory) · entropy, KL, perplexity; prediction is compression  
`29` [Bayesian Inference & Monte Carlo](https://divine-benevolence.github.io/math/chapters/part-h-math-for-ai/29-bayesian-inference-sampling) · priors as regularisers, MCMC, variational inference  
`30` [SVD, PCA, Embeddings & LoRA](https://divine-benevolence.github.io/math/chapters/part-h-math-for-ai/30-low-rank-svd-pca) · rotate, stretch, rotate; keep the biggest stretches  
`31` [Neural Networks & Transformers](https://divine-benevolence.github.io/math/chapters/part-h-math-for-ai/31-neural-networks-transformers) · attention, √d scaling, RoPE, scaling laws  
`32` [Number Formats & Quantization](https://divine-benevolence.github.io/math/chapters/part-h-math-for-ai/32-number-formats-quantization) · FP8/FP4/INT4, scales, outliers, GPTQ/AWQ  
`33` [Compression & Efficient Inference](https://divine-benevolence.github.io/math/chapters/part-h-math-for-ai/33-efficient-inference) · roofline, KV cache, speculative decoding  
`34` [Stochastic Processes & Diffusion](https://divine-benevolence.github.io/math/chapters/part-h-math-for-ai/34-stochastic-processes-diffusion) · Brownian motion, Itô; diffusion reverses heat  
`35` [Reinforcement Learning](https://divine-benevolence.github.io/math/chapters/part-h-math-for-ai/35-reinforcement-learning) · Bellman, policy gradients, RLHF/DPO/GRPO  
`36` [Agentic Workflows](https://divine-benevolence.github.io/math/chapters/part-h-math-for-ai/36-agentic-workflows) · reliability as pⁿ, voting, verify-and-retry

**Appendix**

`A3` [Formula Sheet](https://divine-benevolence.github.io/math/chapters/appendix/A3-auxiliary-formulas) · special functions, series, ∇ in curvilinear coordinates

</details>

---

## In Progress

- **Training** · Training pipelines, recipes and scaling
- **HuggingFace** · The Hub, Transformers, Datasets and the HF toolchain
- **JAX Essentials** · JAX, XLA and functional numerical computing
- **Networking** · Static IPs, multi-GPU fabrics, DGX Spark QSFP setup

## Apps

*In development*

- **Stock Notes** · A personal stock tracker that runs locally — your watchlist, your notes, your layout. Coming soon.
