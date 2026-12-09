---
title: RISC-V on Tiny Tapeout
description: Running real software on RISC-V CPUs taped out on Tiny Tapeout
---

Tiny Tapeout shuttles provide an excellent platform for experimenting with RISC-V CPUs, and this has fostered a
diverse collection of SoCs (system-on-a-chip) that are capable of running Linux, Zephyr, MicroPython or Rust. 

You'll need a Tiny Tapeout demoboard with a shuttle breakout board containing a supported RISC-V project, and a
[QSPI Pmod](https://store.tinytapeout.com/products/QSPI-Pmod-p716541602). Supported shuttles include [TT06](/chips/tt06),
[TTSKY25A](/chips/ttsky25a), [TTSKY25B](/chips/ttsky25b), [TTIHP25A](/chips/ttihp25a), [TTIHP25B](/chips/ttihp25b),
[TTCAD25A](/chips/ttcad25a), [TTGF0P1](/chips/ttgf0p1), [TTGF0P2](/chips/ttgf0p2), [TTGF0P3](/chips/ttgf0p3). An up-to-date
list is available [here](https://github.com/TinyTapeout/tt-riscv#what-runs-where).

{{% notice tip %}}
The upcoming [TTBOAT26](/chips/ttboat26) chip contains a selection of hand-picked projects, including the KianV and
TinyQV SoCs, and will be [available as an add-on to future tapeouts](https://tinytapeout.com/news/ttboat26/).
{{% /notice %}}

We've put together a collection of resources, guides and prebuilt images to help you get started with writing and
executing code on these SoCs which is available at [github.com/TinyTapeout/tt-riscv](https://github.com/TinyTapeout/tt-riscv).
You can also follow the [getting started section](#getting-started) which will take you to the correct guides.

Prebuilt images are available for download from the [releases section of the aforementioned repository](https://github.com/TinyTapeout/tt-riscv/releases/latest).

## Getting Started

1. Identify which shuttle breakout board you have. Do this by:
    - Looking at the silkscreen of the PCB
    - Plugging it into a demoboard, connecting the demoboard to a PC and navigating to the [commander app](https://commander.tinytapeout.com)

2. Check if there is a supported RISC-V project onboard using the [support table](https://github.com/TinyTapeout/tt-riscv#what-runs-where). If multiple are
available, pick whichever one you want to start with!

3. Prepare your demoboard and QSPI Pmod by following the [board setup guide](https://github.com/TinyTapeout/tt-riscv/blob/main/guides/board-setup.md).

3. Return to the [support table](https://github.com/TinyTapeout/tt-riscv#what-runs-where), and pick a guide from the
"Guide" column. These will describe your next steps for running your selected platform (Linux/Zephyr/MicroPython/Rust)
and vary between SoCs.

4. Done! If you run into any issues, let us know in [our Discord](/discord) or by opening an issue on GitHub.