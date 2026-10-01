import { Course } from '../types';

export const COURSES: Course[] = [
  {
    courseCode: 'CO2010',
    title: 'Digital Circuits Design',
    credits: 4,
    semester: 2,
    curriculumVersion: 'rev-2022',
    isCore: true,
    ilos: [
      'Analyze and synthesize synchronous sequential circuits',
      'Design digital logic modules using Verilog Hardware Description Language (HDL)',
      'Implement and test digital architectures on FPGA prototyping boards'
    ],
    description: 'Fundamental principles of combinational and synchronous sequential circuit design, state machine synthesis, programmable logic devices, and hardware description with Verilog.',
    prerequisiteCodes: [],
    suggestedBooks: [
      { title: 'Digital Design and Computer Architecture', authors: 'David Harris & Sarah Harris' }
    ],
    dataStatus: 'verified',
    sourceUrl: 'https://www.ce.pdn.ac.lk/courses/undergraduate/rev-2022/'
  },
  {
    courseCode: 'CO2070',
    title: 'Computer Architecture',
    credits: 4,
    semester: 4,
    curriculumVersion: 'rev-2022',
    isCore: true,
    ilos: [
      'Evaluate instruction set architectures and assembly-level hardware interfaces',
      'Design pipelined processor datapaths with forwarding and branch hazard mitigation',
      'Analyze hierarchical cache structures and virtual memory paging performance'
    ],
    description: 'Structure and operation of modern digital computers. Instruction set principles (RISC-V/MIPS), datapath design, pipelining, memory hierarchy, cache coherence, and I/O interfacing.',
    prerequisiteCodes: ['CO2010'],
    suggestedBooks: [
      { title: 'Computer Organization and Design: The Hardware/Software Interface (RISC-V Edition)', authors: 'David A. Patterson & John L. Hennessy' }
    ],
    dataStatus: 'verified',
    sourceUrl: 'https://www.ce.pdn.ac.lk/courses/undergraduate/rev-2022/'
  },
  {
    courseCode: 'CO3010',
    title: 'Embedded Systems',
    credits: 4,
    semester: 5,
    curriculumVersion: 'rev-2022',
    isCore: true,
    ilos: [
      'Program microcontroller architectures at register-level with deterministic timing',
      'Interface analog/digital sensors, timers, interrupts, and serial communication buses (I2C, SPI, UART)',
      'Develop real-time multi-threaded firmware using an RTOS'
    ],
    description: 'Architectures and design techniques for dedicated embedded microcontrollers. Low-power firmware, hardware timers, ADC/DAC conversion, peripheral bus protocols, and real-time scheduling.',
    prerequisiteCodes: ['CO2070', 'CO1020'],
    suggestedBooks: [
      { title: 'Making Embedded Systems: Design Patterns for Great Software', authors: 'Elecia White' }
    ],
    dataStatus: 'verified',
    sourceUrl: 'https://www.ce.pdn.ac.lk/courses/undergraduate/rev-2022/'
  }
];
