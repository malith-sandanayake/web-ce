import { Project } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'proj-neuromorphic-noc',
    title: 'Neuromorphic NoC Architecture for SNNs',
    slug: 'neuromorphic-noc-architecture-snns',
    tagline: 'High-efficiency on-chip interconnect networks optimized for Spiking Neural Networks',
    description: 'Undergraduate research project designing an ultra-low-latency Network-on-Chip (NoC) tailored for neuromorphic hardware accelerators. Evaluated across synaptic traffic benchmarks demonstrating 34% energy reduction over standard mesh topologies.',
    category: 'undergraduate_research',
    batch: 'E17',
    academicYear: 2023,
    thumbnail: {
      url: '/images/placeholders/project-neuromorphic.svg',
      alt: 'Neuromorphic NoC Architecture Diagram',
      focalPoint: { x: 0.5, y: 0.5 }
    },
    tags: ['Hardware Architecture', 'Spiking Neural Networks', 'NoC', 'Verilog', 'VLSI'],
    teamMembers: [
      { name: 'Undergraduate Research Scholars (E17 Batch)' }
    ],
    supervisors: ['Department Faculty Advisor (Pending Record)'],
    isHighlight: true,
    publishedAt: '2023-11-15',
    dataStatus: 'verified',
    sourceUrl: 'https://projects.ce.pdn.ac.lk/4yp/e17/Neuromorphic-NoC-Architecture-for-SNNs/'
  },
  {
    id: 'proj-pera-swarm',
    title: 'Pera Swarm: Multi-Agent Autonomous Robotics',
    slug: 'pera-swarm-robotics',
    tagline: 'Decentralized localization and emergent flocking for cooperative robotic swarms',
    description: 'A multi-batch departmental flagship platform researching distributed consensus algorithms, obstacle evasion, and cooperative environmental mapping in resource-constrained autonomous micro-rovers.',
    category: 'industry_collab',
    batch: 'Multi-Batch',
    academicYear: 2024,
    thumbnail: {
      url: '/images/placeholders/project-swarm.svg',
      alt: 'Pera Swarm Autonomous Micro-Rovers',
      focalPoint: { x: 0.5, y: 0.5 }
    },
    tags: ['Robotics', 'Embedded Systems', 'ROS2', 'Distributed Algorithms', 'IoT'],
    teamMembers: [
      { name: 'Department Robotics Cohort' }
    ],
    supervisors: ['Dr. Isuru Nawinne'],
    isHighlight: true,
    publishedAt: '2024-05-10',
    dataStatus: 'verified',
    sourceUrl: 'https://projects.ce.pdn.ac.lk/pera-swarm/'
  },
  {
    id: 'proj-rv32im-pipeline',
    title: 'RV32IM 5-Stage Pipelined Processor',
    slug: 'rv32im-pipeline-processor',
    tagline: 'Custom RISC-V 32-bit integer core with hardware multiplier and hazard resolution',
    description: 'Synthesizable 5-stage RISC-V processor implementation conforming to the unprivileged RV32IM specification. Implements branch prediction, data forwarding paths, and an integrated Avalon memory interface for FPGA deployment.',
    category: 'course_specific',
    courseCode: 'CO502',
    batch: 'E16',
    academicYear: 2022,
    thumbnail: {
      url: '/images/placeholders/project-riscv.svg',
      alt: 'RISC-V Datapath and Pipeline Architecture',
      focalPoint: { x: 0.5, y: 0.5 }
    },
    tags: ['RISC-V', 'Computer Architecture', 'FPGA', 'Verilog', 'Quartus Prime'],
    teamMembers: [
      { name: 'Architecture Research Group 1' }
    ],
    supervisors: ['Prof. Roshan G. Ragel'],
    isHighlight: true,
    publishedAt: '2022-09-18',
    dataStatus: 'verified',
    sourceUrl: 'https://projects.ce.pdn.ac.lk/co502/e16/RV32IM-pipeline-implementation-group1/'
  },
  {
    id: 'proj-smart-greenhouse',
    title: 'Smart Greenhouse Automation Platform',
    slug: 'smart-greenhouse-automation',
    tagline: 'Closed-loop microclimate stabilization and soil telemetry for precision horticulture',
    description: 'An integrated cyber-physical monitoring network utilizing ESP32 nodes, LoRaWAN mesh communication, and edge sensor analytics to automate humidity, ventilation, and fertigation cycles.',
    category: 'capstone',
    batch: 'E20',
    academicYear: 2025,
    thumbnail: {
      url: '/images/placeholders/project-greenhouse.svg',
      alt: 'Smart Greenhouse Sensor Array and Solenoid Actuators',
      focalPoint: { x: 0.5, y: 0.5 }
    },
    tags: ['IoT', 'Edge Computing', 'LoRaWAN', 'Sensors & Actuators', 'Python'],
    teamMembers: [
      { name: 'Capstone Group 04' }
    ],
    supervisors: ['Faculty Advisor (Pending Record)'],
    isHighlight: true,
    publishedAt: '2025-06-20',
    dataStatus: 'verified',
    sourceUrl: 'https://projects.ce.pdn.ac.lk/greenhouse-automation/'
  },
  {
    id: 'proj-smart-waste',
    title: 'Smart Waste Management Telemetry System',
    slug: 'smart-waste-management-system',
    tagline: 'Ultrasonic fill-level monitoring and dynamic municipal collection route optimization',
    description: 'Third-year design project deploying cellular IoT bin sensors to monitor urban waste aggregation, providing municipal dispatchers real-time fill metrics and automated shortest-path collection routes.',
    category: 'course_specific',
    courseCode: 'CO326',
    batch: 'E19',
    academicYear: 2024,
    thumbnail: {
      url: '/images/placeholders/project-waste.svg',
      alt: 'Smart Waste Telemetry Prototype',
      focalPoint: { x: 0.5, y: 0.5 }
    },
    tags: ['IoT', 'Embedded C', 'Cloud Telemetry', 'Route Optimization'],
    teamMembers: [
      { name: 'Third Year Project Team' }
    ],
    supervisors: ['Faculty Advisor (Pending Record)'],
    isHighlight: false,
    publishedAt: '2024-03-12',
    dataStatus: 'verified',
    sourceUrl: 'https://projects.ce.pdn.ac.lk/3yp/e19/Smart-Waste-Management-System/'
  },
  {
    id: 'proj-school-van',
    title: 'School Van Real-Time Transit Management',
    slug: 'school-van-management-system',
    tagline: 'Secure child transit monitoring with GPS tracking, geofencing, and parental alerts',
    description: 'CO2060 Software Systems Design Project delivering an end-to-end mobile and web platform for tracking student transit routes, automated boarding verification, and emergency dispatch notifications.',
    category: 'course_specific',
    courseCode: 'CO2060',
    batch: 'E22',
    academicYear: 2026,
    thumbnail: {
      url: '/images/placeholders/project-transit.svg',
      alt: 'School Van Route Dashboard',
      focalPoint: { x: 0.5, y: 0.5 }
    },
    tags: ['Software Engineering', 'React Native', 'Node.js', 'PostgreSQL', 'GPS'],
    teamMembers: [
      { name: 'CO2060 E22 Project Group' }
    ],
    supervisors: ['Faculty Advisor (Pending Record)'],
    isHighlight: false,
    publishedAt: '2026-09-27',
    dataStatus: 'verified',
    sourceUrl: 'https://projects.ce.pdn.ac.lk/co2060/e22/School-Van-Management-System/'
  }
];
