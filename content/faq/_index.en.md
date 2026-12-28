---
title: FAQ
description: Frequently Asked Questions
weight: 90
---

{{% toc %}}

# Support

## I'm stuck, how can I get support?

Join the [discord community with this link](https://tinytapeout.com/discord).

# Chip Specs for TT04 to TT10

## What is the top clock speed?

At least 50MHz. We have received silicon for our test run and are in the process of measuring it.

## How many ins and outs do I get?

* clock and **nreset** (low to reset)
* 8 ins
* 8 outs
* 8 bidirectional IOs

## What PDK is used for the manufacture?

We are using the open source Skywater 130nm [PDK](https://www.zerotoasiccourse.com/terminology/pdk/)

## How big can my design be?

For TT04 to TT10, the standard tile size is about 160x100 um. This is enough for about 1000 digital logic gates, depending on their size. 
You can also buy extra tiles if you need more room.

Here's a 3D view of the [GDS](https://zerotoasiccourse.com/terminology/gds) of my [7 segment seconds counter](https://github.com/tinytapeout/tt04-verilog-demo), a small design that increments a counter every second and shows the result on the 7 segment display.

Click the picture to open an interactive viewer.

[![7 seg](/images/faq/7segtt04.png)](https://gds-viewer.tinytapeout.com/?model=https://tinytapeout.github.io/tt04-verilog-demo/tinytapeout.gds.gltf)

## When will the chips get manufactured?

The chips are taking between 6 and 9 months to manufacture. Then we need to do PCBA, test and order fulfillment. So expect up to 1 year's wait time!

You can find an up to date estimate for each shuttle in the [chips page](/chips).

# Purchasing / Product FAQs

## What is the price?

You can use our handy [calculator](https://app.tinytapeout.com/calculator?tiles=1&pcbs=1) to check pricing. 

Your allocations and projects will be found at [app.tinytapeout.com](https://app.tinytapeout.com/).

## What is a coupon?

A coupon is a code that gives you a bundle of Tiny Tapeout items for free or prepaid, for example through a workshop, a
university course or a sponsor. A coupon can include:

- **Tiles**: space on the chip for your design
- **DevKits**: the board your chip is shipped on
- **Analog pins**: for analog designs

Each coupon can be used once.

## How can I get coupons?

Please contact us at support@tinytapeout.com to discuss how we can help you.

## How do I redeem a coupon?

1. Go to [app.tinytapeout.com/redeem](https://app.tinytapeout.com/redeem) and sign in with GitHub.
2. Choose the shuttle (the chip run) you want to use it on.
3. Enter the code and click "Validate". You will see what the coupon includes and, if it has one, its expiry date.
4. Click "Redeem".

You can also redeem a coupon while creating a project.

Good to know:

- **Everything on the coupon is added at once**, to your account, on the shuttle you chose.
- **The shuttle choice is final.** Redeemed items cannot be moved to another shuttle, and the coupon cannot be used again, even if you do not use everything it gave you.
- **Redeem early.** You do not need a finished design to redeem. Redeeming secures your tiles; you can submit the design later, up to the shuttle deadline.

A coupon can also have its own expiry date, shown when you click "Validate". After that date the coupon cannot be
redeemed at all.

## What are reserved tiles?

Some workshops and programmes have tiles reserved for them on a specific shuttle, so the shuttle cannot sell out
before their participants redeem.

- A programme's coupons **only work on the shuttle that holds the reservation.** Pick that shuttle when redeeming.
- The shuttle page on the app lists each reservation, how many of its tiles have been redeemed, and when it expires.

### When do reserved tiles expire?

A reservation ends a set time before the shuttle deadline, shown to you on the shuttle page. After that, tiles not yet
redeemed go back on general sale.

Your coupon will still work on the same shuttle, but only while the shuttle has free tiles. If the shuttle has filled
up, the coupon can no longer be redeemed there. **Make sure you redeem your coupon before the reservation expires**,
even if your project is not yet ready.

## I've redeemed my coupon, now what?

1. Create your project in the app and link it to your GitHub repository.
2. Submit it **before the shuttle deadline**. Your redeemed tiles are used when you submit.

Unused tiles do not carry over to a later shuttle.

{{% notice info %}}
**Information for teachers and team leads:**
\
\
You can transfer unused tiles to someone else via the app, using to their GitHub username. This must be done before the
deadline. Devkits cannot be transferred.
{{% /notice %}}

### Coupon redemption error messages

| Message                                            | What it means                                                                          |
| -------------------------------------------------- | -------------------------------------------------------------------------------------- |
| "Coupon not found" / "Coupon does not exist"       | Check the code for typos and extra characters                                          |
| "Coupon has already been used"                     | Each code works once. If you did not use it, contact whoever gave it to you            |
| "Coupon has expired"                               | The coupon's own expiry date has passed                                                |
| "This coupon can only be redeemed on ..."          | It is a programme coupon: choose the shuttle named in the message                      |
| "Sorry, not enough tiles available on the shuttle" | The shuttle is full, or its free tiles are reserved for other programmes               |
| "... the shuttle has sold out of subsidized PCBs"  | The coupon includes a discounted DevKit and that shuttle's discounted DevKits are gone |
| "Coupons cannot be redeemed on this shuttle."      | That shuttle is invite-only; ask in its Discord channel                                |

Still stuck? Ask in the [Tiny Tapeout Discord](https://tinytapeout.com/discord) or contact the person who gave you the
coupon.

## How many chips will I receive? Can I order more?

You only get 1 chip. If you want more chips you have to order more of the devkit PCBs - the early bird price is only available once per person.

## What is a 'tile'?

A tile is a unit of area on the chip, and the chip is made up of multiple tiles. These tiles contain different user-submitted projects. A project gets at least one tile, which is roughly equivalent to 1000 digital logic gates.

A chip is made up of a grid of tiles from all participants on a specific tapeout. See [Tiny Tapeout Chips](/chips/).

You can buy as many tiles as you need for your design. See [What is the price?](#what-is-the-price).

The purchase of a tile does not include a devkit board, but one can be purchased.

## What is a 'devkit'?

A devkit (short for development kit, aka "DevKit" or "dev-kit") is a set of components that provide an interface
to the shuttle's ASIC. The devkit consists of two PCBs (printed circuit boards) - a 'demo board' and a 'breakout board'.

The breakout board contains the shuttle's ASIC, and connects to the demo board via a set of pins. The demo board contains
a microcontroller and relevant firmware for you to interface with it via the [Tiny Tapeout Commander](https://commander.tinytapeout.com/).
The demo board also contains additional connectors and components (LEDs, 7 segment display, DIP switches) for you to
interact with.

The devkit we provide is a pre-assembled board, so it is ready for you to use as soon as you receive it. There are no
plans to provide a DIY devkit, however the files are available on GitHub ([github.com/TinyTapeout/tt-demo-pcb](https://github.com/TinyTapeout/tt-demo-pcb)).

When you purchase 1 devkit, you will receive 1 demo board and 1 breakout (aka "carrier") board.

## I already have a demo board. Can I get my tile on only a breakout board without buying an additional demo board?

No, not at this time. The devkits are sold only as a pre-assembled set of both the demo board and the breakout board. 

We generally don't sell the breakout board separately, and we don't sell the chip separately either. See [Can I get the chip by itself?](#can-i-get-the-chip-by-itself)

Some prior shuttles may be available in the store:

- [TT07](https://store.tinytapeout.com/products/TT07-ASIC-IC-kit-p759305511)
- [TT05](https://store.tinytapeout.com/products/TT05-ASIC-IC-kit-p684655153)

## When do I have to provide my shipping address?

Shipping addresses are collected after the shuttle has been manufactured. We do it this way because we don't want to
collect addresses in case people move homes.

You can expect a notification from us around the expected delivery date for your shuttle - you can view this on our
[chips](/chips) page.

## What is an 'analog slot'?

An analog slot is 1x2 tiles large, and there are a limited number of available slots per shuttle. Availability of analog
slots can be seen via the shuttle status page.

{{% figure src="images/analog-slots-example-ttsky26a.jpg" title="Availability of analog slots on TTSky26a" %}}

An analog _project_ can take up a maximum of two analog slots - therefore valid sizes for analog projects are either 1x2
or 2x2. Tiles may be slightly smaller if using the 3V3 power gate.

If you require a larger size, you will be charged as if you had submitted multiple 1x2/2x2 projects separately. For
example, if you wanted 3x2 tiles and 4 pins for a single project, you'll be charged for 2x2 tiles + 4 pins, then 1x2
tiles + 4 pins - even if you are only using 4 pins for your project.

## Can I buy older chips?

Leftover chips and PCBs get put into our [shop](https://store.tinytapeout.com/). We only sell spares, so there is no guarantee there will be any.

## Can I get the chip by itself?

Unfortunately no. We don't ship bare dies either. The best way to get access to a chip is to pre-order a devkit and
desolder the chip from the breakout board, or to wait for an ASIC kit (see our
[TT07](https://store.tinytapeout.com/products/TT07-ASIC-IC-kit-p759305511) one as an example) to appear in the shop. ASIC
kits aren't guaranteed for every shuttle.

Some shuttles (such as our GF180-based ones) don't come with a traditionally packaged chip - they instead have the die
bonded to a PCB directly (called chip-on-board, or COB) and therefore cannot be removed.

If you are designing a PCB and wish to use a Tiny Tapeout chip, then we recommend that you design your PCB to interface
with our breakout board - it will provide you with 2 connectors where you get all of the signals of the chip. See our
[breakout board schematics](https://github.com/tinytapeout/breakout-pcb) on GitHub.

If your goal was to save money by ordering the chip by itself, then you would be saving very little - a significant
portion of the costs stem from the chip itself, along with all the logistics and handling related to it. The cost of the
PCB components is minimal compared to the ASIC itself.

# Wokwi FAQs

## How do I do x, y, z with Wokwi?

Wokwi's [documentation is here](https://docs.wokwi.com/?utm_source=wokwi). We don't have much documentation yet for the [ASIC](https://www.zerotoasiccourse.com/terminology/asic/) version of Wokwi.

## Shortcut keys

* select a component and press **delete** to remove it
* select a component (or shift select to add more components), then **d** to duplicate it.
* shift and drag to drag a box around multiple components
* + and - to zoom in and out
* [More here](https://docs.wokwi.com/guides/diagram-editor#keyboard-shortcuts).

## Can I copy and paste from one Wokwi design to another?

1. Select all the parts you want to copy (using shift and click the parts or shift and drag a box)
2. Copy them to clipboard (Ctrl+C or Cmd+C)
3. Go to the target project, click on the diagram editor, and paste (Ctrl+V or Cmd+V) 

## How can I undo / redo?

* Ctrl+Z & Ctrl+Y or ⌘Z / ⌘Y on a Mac.

## How do I find out the wiring of the 7 segment display?

Clicking on a component will bring up a ? in a circle. Click on the ? to [get the help](https://docs.wokwi.com/parts/wokwi-7segment).

## Do I have to use the 7 segment?

No, you can delete it and put whatever you want there. There are many other components you can choose from the + menu. But if you get a PCB, it will only have the 7 segment on it. You'd need to plug the board into a breadboard and add your extra components after.

## How do I add new gates?

Either duplicate an existing one (select it and press **d**), or:

* press the + button menu at the top of the page,
* in the filter box, type 'logic' to filter only the logic gates.

## How do I move a set of gates?

Select all the ones you want to move (using shift and click the parts or shift and drag a box). Then drag the selection.

## How do I use the clock block?

You can use the first input as the clock. If you need to change the clock frequency you have to do it by editing the json diagram file. Set the "frequency" attribute to the frequency you want in Hz (e.g. "10000" or "10k" for 10 KHz).

Tiny Tapeout will support a wide range of clock frequencies (we anticipate up to 50 MHz). However, to make sure Wokwi simulates your design fast enough, you should not use a clock frequency higher than 100 KHz while simulating your design.

![clock](/images/faq/clock_freq.png)

## Are there some examples of projects people have made?

Check the [chips](/chips) page.

## Do I need to delete unused digital gates?

No, unused gates will be optimised out by the ASIC tools.

## I found and fixed a problem in my design - do I need to resubmit?

Yes, you need to 

* [re-run the github action](#i-updated-and-saved-my-wokwi-design-how-do-i-re-run-the-github-action-to-update-the-gds-files).
* Tell us to use your latest version using the [Tiny Tapeout application](https://app.tinytapeout.com/).

## Do I need to use Wokwi, or could I use an HDL?

If you're an advanced user, you can use the HDL of your choice. See the [HDL page](/hdl) for more information. 

## My Wokwi design fails with an "unmapped dff cell" error - what do I do?

You may be using an unsupported flip flop configuration in a project which is targeting the IHP PDK. Depending on your
circuit, the quickest fix may be to replace all instances of `wokwi-flip-flop-dsr` with `wokwi-flip-flop-dr` within the
`diagram.json` file. This does mean that you lose the `set` functionality of the flip-flop, so it may not always be suitable.


# Tiny Tapeout FAQs

## Where can I find the the template to get started?

You can access it on the [Getting Started Page](/digital_design/wokwi).

## Which of my builds will be submitted for fabrication?

If you update your project and want us to use your latest version, you have to [go to your submission](https://app.tinytapeout.com/) and create a new submission.

You can keep updating your design up to the tapeout deadline.

## How do I change the repository I've used for my project?

See our guide on [changing your submitted project repository](/guides/change-project-repo) to change the repository that
you've associated with your submitted project.

## Submission fails asking to reharden the project for the correct PDK - how do I do this?

Example error message:
> This project was hardened for sky130A, but you are trying to submit it to a shuttle using ihp-sg13g2. Please reharden 
the project for the correct PDK and try again.

This error message appears when you have hardened your design for one process, but are attempting to submit onto a shuttle
which uses a different process. In the example above, the project was hardened with the SkyWater PDK, but is being
submitted on an IHP shuttle - the manufacturing process is different and therefore the submission fails.

To fix this you can either:
- Migrate your source files onto the correct project template
- Copy all the files from the correct template into your existing repo
    - These should replace anything in `.github/workflows`, `.devcontainer` and `test/Makefile`

## How do I correctly attribute authorship for a project?
By default our templates are licensed under the Apache-2.0 license. You should update any copyright headers with your
information - for example, in `src/project.v` there is a copyright header:

```verilog
/*
 * Copyright (c) 2024 Your Name
 * SPDX-License-Identifier: Apache-2.0
 */
```

You can familiarise yourself with the license at <a href="http://www.apache.org/licenses/LICENSE-2.0" target="_blank">http://www.apache.org/licenses/LICENSE-2.0</a>.

If you are forking an existing project, it's very important that you respect the author's original license. Some licenses
are extremely permissive (e.g. MIT), others less so. With Apache-2.0, you are required to preserve any copyright and license
notices from the forked project, but modifications can be re-licensed and distributed as you wish.

You must not simply fork a project and update the attribution to your name - this would be in violation of the Apache-2.0 license,
and may be subject to removal if not corrected.

You are encouraged to research more about open-source licenses - visit <a href="https://choosealicense.com/" target="_blank">https://choosealicense.com/</a>.

## Is it TinyTapeout or Tiny Tapeout?

It's Tiny Tapeout. See the [Branding](/branding) page for more information.

# Github FAQs

## When I commit my change, the GDS action isn't running

You need to enable the actions.

1. Go to the Actions tab,
2. Click the enable actions button.

![actions](/images/faq/enable_action.png)

Also see the next FAQ on the GDS action failing on 'pages'.

## My GitHub action is failing on the 'pages' part.

Due to Github limitations, you need to do make a change to the settings of your repository to get everything to work.

1. Go to Settings tab,
2. Select Pages,
3. Change Source from Deploy from a branch to **GitHub Actions**.

![actions](/images/faq/action_pages.png)

## My GDS action is taking much longer than usual

A typical Tiny Tapeout GDS action often completes in about 5 minutes for a small design. As your project grows, the GDS flow may take significantly longer due to increased placement and routing complexity. A project can't be submitted to a shuttle if its GDS action is failing - which will be the case if the design is too large to route.

If the GDS action starts taking 20-25 minutes or more, especially if it later fails during placement or routing, your design may be running out of available tile area.

The default Tiny Tapeout project size is 1x1. Larger designs may require additional tiles to be purchased. See [app.tinytapeout.com](https://app.tinytapeout.com/) and the [calculator](https://app.tinytapeout.com/calculator).

You can experiment with different tile sizes without purchasing them. Just update the `info.yaml` and see if the GDS action passes.

Consider buying enough tiles in advance to accommodate your design, or optimizing your design to fit within the default 1x1 tile if possible. There are often no tiles available near the submission deadline, so it's important to plan ahead if you anticipate needing more space.

You can edit your project's info.yaml to increase the tile size. The next step up is 1x2, but you can go larger if your design requires it. For example:

```yaml
  tiles: "1x2"
```

After updating info.yaml, commit the change and re-run the GDS action.

Common symptoms include:

- placement failures
- routing congestion
- high utilization warnings
- "Detailed placement failed" error message
- unusually long GDS action runtimes

## My 'viewer' job fails after enabling GitHub Pages and rerunning it on an existing GDS action

This error occurs when you have done the following:
1. Have the GDS built, but have not configured GitHub Pages in the repository settings
2. Then configured GitHub Pages and attempted to rerun the 'viewer' job from the existing GDS action

It will appear as the following error message:
> Error: Multiple artifacts named "github-pages" were unexpectedly found for this workflow. Artifact count is 2.

Solution: simply rerun the action by pushing another commit, or via the Actions tab in your repository (see the figure below).

{{< figure src="/images/faq/rerun_actions.png" title="Rerunning the GDS action via the Actions tab">}}

## I got an error on my GitHub GDS action.

The best way to let me know is to ask a question in our [community discord chat](/discord), in the #questions channel. Include a link to your repository and the error message.

## I got an error on my GitHub Documentation action.

You might not have filled in enough fields, we require the following fields to be filled:

    author
    title
    description
    how_it_works
    how_to_test
    language

## I updated and saved my Wokwi design, how do I re-run the Github action to update the GDS files?

1. Go to your repository, click the actions tab
2. Then click the 'gds' workflow
3. Then click the 'Run workflow' button
3. Then click the 'Run workflow' button

![actions](/images/faq/rerun_actions.png)

## What are all the files in the artifact?

There are lots!

* src - the source files for your chip:
    * user_module_xxxxx.v the [Verilog](https://www.zerotoasiccourse.com/terminology/hdl/) file that represents your Wokwi design.
    * config.tcl - config file for the [OpenLane](https://www.zerotoasiccourse.com/terminology/openlane/) ASIC tool flow that turns the Verilog into [GDS](https://www.zerotoasiccourse.com/terminology/gds2/).
    * cells.v translates the modules into the [standard cells](https://www.zerotoasiccourse.com/terminology/standardcell/) available for the Skywater 130nm process.
* runs/wokwi/reports/metrics.csv - a detailed summary report of the tool flow. It's beyond the scope of this doc for now to explain it all.
* runs/wokwi/reports/synthesis/1-synthesis.stat.rpt.strategy4 report of the standard cells used for your design. 
* runs/wokwi/results/final/ (just the most important described here)
    * gds - the final GDS file that will be added to the Tiny Tapeout submission.
    * lef - an abstract version of the GDS with less information, used for routing.
    * verilog - the gate level verilog of your design.

# ASIC FAQs


## What do all these acronyms you keep using mean?

Sorry! We are trying to keep it accessible but we'll inevitably use some ASIC terminology at some point! See the [terminology guide here](https://zerotoasiccourse.com/terminology/).

## Why do I have fewer / more standard cells than I expected?

Logic synthesis has to convert Verilog to a data structure which has specific properties so that a technology library (like Sky130) can be mapped to it, so that it can actually be fabricated.

If you have 2 inverters in series, Yosys (the synthesis tool) may well optimise them both out, so you end up with less cells than expected.

However, if you have only 8 cells, your design is probably completely optimised out. Maybe you didn't connect the inputs or outputs?

## Why is target density set to 60%? Should I change it to 100% or should I add another tile?

Routing tends to take up more space than the logic. Also, there needs to be space for OpenLane to add extra cells:

* tap cells - make sure the substrate is correctly biased for the transistors.
* [antenna diodes](https://www.zerotoasiccourse.com/terminology/antenna-report/) - protect transitor gates during manufacture.

Some people have successfully increased the target density to around 62%. Alternatively you can buy an additional tile.

## How can I learn more about ASICs and how to design them?

[Check out Matt's Zero to ASIC course!](https://zerotoasiccourse.com/)


## How can I map an additional external clock to one of the GPIOs?

Tiny Tapeout provides a set of 24 general-purpose I/O pins: 8 are input-only (`ui_in`), 8 are output-only (`uo_out`) and 8 are tri-state bi-directional (`uio_*`).
By default, the `clk` input port is used as the main clock, generated by the demo board's microcontroller. However, it is possible to use one of the `ui_in` inputs as an auxiliary clock.
In this case, you need to give the flow your own timing constraints (SDC file).

As an example, let's assume two clocks are needed: the one generated by the demo board, which we name `rp_clk`, and an auxiliary one generated by an off-board FPGA, which we name `fpga_clk`.
Both clocks have the same frequency, but an unknown phase relationship. Let's also assume that no signal crosses between the two clock domains. We map `fpga_clk` to pin `ui_in[0]`.

Add the following lines to `src/config.json`, replacing the existing `CLOCK_PORT` line:

```json
  "CLOCK_PORT": ["clk", "ui_in[0]"],
  "PNR_SDC_FILE": "dir::project.sdc",
  "SIGNOFF_SDC_FILE": "dir::project.sdc",
```

`CLOCK_PORT` lists both clock ports, and the two `SDC_FILE` lines replace the default constraints with your own file, `src/project.sdc`, for place and route and for the final timing analysis.
Your SDC file replaces the default one completely, so it has to define every clock and I/O constraint itself.

Here are the contents of `src/project.sdc`:

```tcl
# Values shared by both clocks (this only works because they have the same period)
set input_delay_value [expr $::env(CLOCK_PERIOD) * $::env(IO_DELAY_CONSTRAINT) / 100]
set output_delay_value [expr $::env(CLOCK_PERIOD) * $::env(IO_DELAY_CONSTRAINT) / 100]
set_max_fanout $::env(MAX_FANOUT_CONSTRAINT) [current_design]
if { [info exists ::env(MAX_TRANSITION_CONSTRAINT)] } {
    set_max_transition $::env(MAX_TRANSITION_CONSTRAINT) [current_design]
}
if { [info exists ::env(MAX_CAPACITANCE_CONSTRAINT)] } {
    set_max_capacitance $::env(MAX_CAPACITANCE_CONSTRAINT) [current_design]
}
set cap_load [expr $::env(OUTPUT_CAP_LOAD) / 1000.0]

# All inputs except the two clock ports
set data_inputs [all_inputs]
foreach clk_port [list [get_ports clk] [get_ports {ui_in[0]}]] {
    set idx [lsearch $data_inputs $clk_port]
    set data_inputs [lreplace $data_inputs $idx $idx]
}

# clk: generated by the demo board's microcontroller
create_clock [get_ports clk] -name rp_clk -period $::env(CLOCK_PERIOD)
set_input_delay $input_delay_value -clock [get_clocks rp_clk] $data_inputs
set_output_delay $output_delay_value -clock [get_clocks rp_clk] [all_outputs]

# ui_in[0]: generated by an external FPGA
create_clock [get_ports {ui_in[0]}] -name fpga_clk -period $::env(CLOCK_PERIOD)
set_input_delay $input_delay_value -clock [get_clocks fpga_clk] -add_delay $data_inputs
set_output_delay $output_delay_value -clock [get_clocks fpga_clk] -add_delay [all_outputs]

# The two clocks have unrelated phases, and no path crosses between them
set_clock_groups -asynchronous -group [get_clocks rp_clk] -group [get_clocks fpga_clk]

set_clock_uncertainty $::env(CLOCK_UNCERTAINTY_CONSTRAINT) [all_clocks]
set_clock_transition $::env(CLOCK_TRANSITION_CONSTRAINT) [all_clocks]

# Same driving cells, load and derating as the default constraints
set_driving_cell \
    -lib_cell [lindex [split $::env(SYNTH_DRIVING_CELL) "/"] 0] \
    -pin [lindex [split $::env(SYNTH_DRIVING_CELL) "/"] 1] \
    $data_inputs
if { ![info exists ::env(SYNTH_CLK_DRIVING_CELL)] } {
    set ::env(SYNTH_CLK_DRIVING_CELL) $::env(SYNTH_DRIVING_CELL)
}
set_driving_cell \
    -lib_cell [lindex [split $::env(SYNTH_CLK_DRIVING_CELL) "/"] 0] \
    -pin [lindex [split $::env(SYNTH_CLK_DRIVING_CELL) "/"] 1] \
    [list [get_ports clk] [get_ports {ui_in[0]}]]
set_load $cap_load [all_outputs]
set_timing_derate -early [expr 1 - $::env(TIME_DERATING_CONSTRAINT) / 100.0]
set_timing_derate -late [expr 1 + $::env(TIME_DERATING_CONSTRAINT) / 100.0]

# Same clock propagation handling as the default constraints
if { [info exists ::env(OPENLANE_SDC_IDEAL_CLOCKS)] && $::env(OPENLANE_SDC_IDEAL_CLOCKS) } {
    unset_propagated_clock [all_clocks]
} else {
    set_propagated_clock [all_clocks]
}
```

The file is based on LibreLane's default constraints (`base.sdc`), extended to two clocks:

1. Values that don't depend on the clock are computed first. This only works because both clocks have the same period.
2. `rp_clk` is created, with the I/O delays relative to it.
3. `fpga_clk` is created next, with its own I/O delays (`-add_delay` keeps the ones for `rp_clk`).
4. The two clocks are declared asynchronous, so no paths between them are timed.
5. Uncertainty, driving cell, load and derating follow, as in the default file.

With this, the flow builds a clock tree for each clock and runs timing analysis on both.

If your clocks have different periods, set `CLOCK_PERIOD` in `src/config.json` to the faster one (synthesis only uses `CLOCK_PERIOD`, not your SDC file), and give each clock its own period and I/O delay values in the SDC file.

These constraints only apply to hardening your own project. They don't cover the path from the chip's pins through the Tiny Tapeout multiplexer to your project.

## Can I use a different HDL instead of Verilog?

There is some support for VHDL, but the open-source tools are mainly geared towards Verilog so some features may not
work as expected. You can get started with VHDL via our Verilog template and simply specify your VHDL source files in
`info.yaml`. The build action will convert your VHDL source files into Verilog individually via GHDL. This comes with
downsides however - you won't be able to use any custom types or records, and you will have to treat each module
instanciation as a black box.

There is a Chisel template available (thanks to Martin Schoeberl!): [github.com/TinyTapeout/ttihp-chisel-template](https://github.com/TinyTapeout/ttihp-chisel-template)