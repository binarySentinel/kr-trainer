'use strict';

const LAB_SOURCE = 'https://se.ifmo.ru/courses/csbasics#labs';

const LAB_EXAMPLES = [
  {
    lab: 2, variant: 243, note: 'Load the assigned memory image at 109 and trace the arithmetic and bitwise instructions.',
    hex: `106: E112
107: 6108
108: 0100
109: + 0200
10A: 6107
10B: 6108
10C: E111
10D: A106
10E: 2111
10F: E112
110: 0100
111: 2111
112: 6108`
  },
  {
    lab: 3, variant: 324, note: 'Load the two-column assignment as one memory image. Execution starts at 43C.',
    hex: `438: 044C | 446: 7EF4
439: A000 | 447: F901
43A: 4000 | 448: EEF2
43B: E000 | 449: 843A
43C: + AF80 | 44A: CEF9
43D: 0740 | 44B: 0100
43E: 0680 | 44C: F000
43F: EEFB | 44D: 0600
440: AF04 | 44E: 05F3
441: EEF8 | 44F: 007A
442: AEF5
443: EEF5
444: AAF4
445: F303`
  },
  {
    lab: 4, variant: 234, note: 'Starts at 126 and calls the subroutine at 69A. Sample inputs replace the task’s placeholders: Z=3, Y=2, X=1 at 13E–140. Change these words to test other inputs.',
    hex: `126: + 0200 | 134: 4E0C | --------- | 6A7: 00B2
127: EE19 | 135: EE0B | 69A: AC01
128: AE17 | 136: AE08 | 69B: F204
129: 0700 | 137: 0740 | 69C: F003
12A: 0C00 | 138: 0C00 | 69D: 7E08
12B: D69A | 139: D69A | 69E: F004
12C: 0800 | 13A: 0800 | 69F: F803
12D: 4E13 | 13B: 6E05 | 6A0: 0500
12E: EE12 | 13C: EE04 | 6A1: 4E05
12F: AE0E | 13D: 0100 | 6A2: CE01
130: 0740 | 13E: 0003 | 6A3: AE02
131: 0C00 | 13F: 0002 | 6A4: EC01
132: D69A | 140: 0001 | 6A5: 0A00
133: 0800 | 141: F5A6 | 6A6: 0A5A`
  },
  {
    lab: 5, variant: 234,
    note: 'After Run, open I/O devices. On ВУ-3 send the count byte first, then each Windows-1251 byte, pressing Готов once per byte. For example, send 02, C4, C0 to store «ДА» as C0C4 at 5DE.',
    src: `        ORG 0x3CE
START:  CALL $READ_BYTE
        ST $LEN
        ST COUNT
        CMP #0
        BEQ DONE
NEXT:   CALL $READ_BYTE
        ST LOW
        LD COUNT
        DEC
        ST COUNT
        BEQ ODD_BYTE
        CALL $READ_BYTE
        SWAB
        OR LOW
        ST (PTR)+
        LD COUNT
        DEC
        ST COUNT
        BNE NEXT
DONE:   HLT
ODD_BYTE: LD LOW
        ST (PTR)+
        HLT
READ_BYTE: IN 7
        AND #0x40
        BEQ READ_BYTE
        CLA
        IN 6
        RET
COUNT:  WORD 0
LOW:    WORD 0
PTR:    WORD $BUFFER
        ORG 0x5DD
LEN:    WORD 0
BUFFER: WORD 0
`
  },
  {
    lab: 6, variant: 234, note: 'Cycle through signed X values at 03A. ВУ-1 requests −2X − 8; ВУ-2 requests a bitwise OR of its data byte with X. The assignment requires interrupt handlers and range checks.'
  },
  {
    lab: 7, variant: 2543, note: 'Implement ROL X for opcode 0F0X and set NZVC. Start the test program at 469 and test the synthesized microcode.'
  }
];
