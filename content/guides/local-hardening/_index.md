---
title: 'Hardening Tiny Tapeout Projects Locally'
linkTitle: 'Local hardening'
description: 'Hardening your Tiny Tapeout projects with LibreLane, to speed up iteration times'
weight: 60
---

This document explains how to harden your Tiny Tapeout projects locally, to speed up iteration times. The whole process should take roughly 10 minutes.

It uses the [factory-test](https://github.com/TinyTapeout/ttsky25b-factory-test) project as an example.

## 1. Environment Setup

You need Python 3.11 or newer installed on your system. You can test which python version you have by running `python3 --version`.

{{% notice note %}}
On some systems the python binary is called `python` and not `python3`.
{{% /notice %}}

If you have an older python version, you can [install uv](https://docs.astral.sh/uv/getting-started/installation/) as an alternative.

You also need a recent version of Docker installed on your system.

We assume your project was cloned to `~/factory-test`. If you don't have a project yet, and want to follow these instructions to prepare your local setup, you can clone the `factory-test` repo by running the following command:

```sh
git clone https://github.com/TinyTapeout/ttsky25b-factory-test ~/factory-test
```

## 2. Clone tt-support-tools

Clone the [tt-support-tools](https://github.com/TinyTapeout/tt-support-tools) repo (`main` branch) inside the `tt` directory of your project:

```sh
cd ~/factory-test
git clone https://github.com/TinyTapeout/tt-support-tools tt
```

## 3. Python and Pip Dependencies

Create a dedicated directory for the virtual Python environment and initialize it. You can use Python's own `venv`
package or [uv](https://docs.astral.sh/uv/).

{{< tabs groupId="python-venv-setup" >}}
{{% tab name="venv" %}}
```sh
mkdir ~/ttsetup
python3 -m venv ~/ttsetup/venv
source ~/ttsetup/venv/bin/activate
```
{{% /tab %}}

{{% tab name="uv" %}}
```sh
mkdir ~/ttsetup
uv venv --python 3.12 ~/ttsetup/venv
source ~/ttsetup/venv/bin/activate
```
{{% /tab %}}
{{< /tabs >}}

{{% notice note %}}
**MacOS users:** You may need to install additional dependencies before you can run the next command. Run the following:
`brew install libpng qhull cairo`
{{% /notice %}}

Then install the dependencies:

```sh
pip install -r ~/factory-test/tt/requirements.txt
```

## 4. Set up environment variables

Set up `PDK_ROOT` to the path of the directory that will contain the PDK. `PDK` and `LIBRELANE_TAG` specify, respecively,
the version of the PDK and the version of [LibreLane](https://librelane.readthedocs.io/en/latest/) you will use. Select
the relevant PDK below.

{{< tabs groupId="pdk-env-vars" >}}
{{% tab name="SKY130" %}}
This is for the SkyWater 130nm PDK.
```sh
export PDK_ROOT=~/ttsetup/pdk
export PDK=sky130A
export LIBRELANE_TAG=3.0.17
```
{{% /tab %}}

{{% tab name="GF180MCU" %}}
This is for the GlobalFoundries 180nm PDK.
```sh
export PDK_ROOT=~/ttsetup/pdk
export PDK=gf180mcuD
export LIBRELANE_TAG=3.0.14
```
{{% /tab %}}

{{% tab name="IHP SG13CMOS5L" %}}
This is for IHP projects using the IHP SG13CMOS5L PDK.
```sh
export PDK_ROOT=~/ttsetup/pdk
export PDK=ihp-sg13cmos5l
export LIBRELANE_TAG=3.1.0.dev8
```
{{% /tab %}}
{{< /tabs >}}

{{% notice note %}}
These values may change in the future. Use the LibreLane version that your shuttle's GitHub Action uses: open
[tt-gds-action/action.yml](https://github.com/TinyTapeout/tt-gds-action/blob/main/action.yml) at the tag from your
project's `.github/workflows/gds.yaml` (e.g. `ttihp27a`) and look for `LIBRELANE_VERSION` in the "Set up environment
variables" step. LibreLane also selects the PDK version, so a different LibreLane version may harden your project with a
different PDK than the one precheck uses.
{{% /notice %}}

## 5. Install LibreLane

```sh
pip install librelane==$LIBRELANE_TAG
```

## 6. Harden your project

Congratulations, you are ready to harden your project!

{{% notice note %}}
All the `tt_tool.py` commands below take a `--pdk $PDK` argument, which selects the PDK using the `PDK` environment
variable you set in step 4. If `tt_tool.py` doesn't recognize the `--pdk` argument, update tt-support-tools by running
`git -C tt pull`. The `--ihp` and `--gf` flags used by older versions of this guide are deprecated.
{{% /notice %}}

First, generate the LibreLane configuration file:

```sh
cd ~/factory-test
./tt/tt_tool.py --pdk $PDK --create-user-config
```

Then run the following command to harden the project locally.
Notice that this command **requires you to have Docker** (or a compatible container engine) installed and running.

```sh
./tt/tt_tool.py --pdk $PDK --harden
```

{{% notice info %}}
If your design is too large to harden via GitHub Actions (i.e. the action is killed before it completes), you can submit
a locally hardened version instead.  Refer to the [dedicated section](#submitting-a-locally-hardened-version-of-your-design)
for more info.
{{% /notice %}}

It's also recommended to run the following command, checking for any synthesis / clock warnings:

```sh
./tt/tt_tool.py --pdk $PDK --print-warnings
```

# Rehardening

Once you set your environment, you can reharden at any time. Before running `tt_tool.py`, make sure to set the environment variables (as explained in step 1 above), and reactivate the Python virtual environment by running the following command:

```sh
source ~/ttsetup/venv/bin/activate
```

If you make changes to your project configuration (e.g. increase the number of tiles), you'll need to update the LibreLane configuration file by running the following command in your project's directory:

```sh
./tt/tt_tool.py --pdk $PDK --create-user-config
```

To reharden, run:

```sh
./tt/tt_tool.py --pdk $PDK --harden
```

## Running the RTL tests

```sh
cd test
pip install -r requirements.txt
make -B
```

## Running the gate level tests

{{% notice tip %}}
Make sure you select the relevant tab below for the PDK you're using - IHP models don't have power pins and therefore
use the unpowered netlist (`nl`) instead of the powered one (`pnl`).
{{% /notice %}}

{{< tabs groupId="gl-tests" >}}
{{% tab name="SKY/GF" %}}
```sh
cd test
pip install -r requirements.txt
TOP_MODULE=$(cd .. && ./tt/tt_tool.py --pdk $PDK --print-top-module)
cp ../runs/wokwi/final/pnl/$TOP_MODULE.pnl.v gate_level_netlist.v
make -B GATES=yes
```
{{% /tab %}}

{{% tab name="IHP" %}}
```sh
cd test
pip install -r requirements.txt
TOP_MODULE=$(cd .. && ./tt/tt_tool.py --pdk $PDK --print-top-module)
cp ../runs/wokwi/final/nl/$TOP_MODULE.nl.v gate_level_netlist.v
make -B GATES=yes
```
{{% /tab %}}
{{< /tabs>}}

{{% notice info %}}
If the `make -B GATES=yes` command fails with something like `make[1]: *** No rule to make target '[...]/ttsetup/pdk/sky130A/libs.ref/sky130_fd_sc_hd/verilog/primitives.v', needed by 'sim_build/gl/sim.vvp'. Stop.`
then you just need to run a couple of commands in order to enable the PDK.
<br>
<br>
First, run `ciel ls`. It should output a list of installed PDKs and their git hash - copy this hash, or the latest if
you have multiple installed. Finally, run `ciel enable <hash>` - for example, `ciel enable 8afc8346a57fe1ab7934ba5a6056ea8b43078e71`.
You should be able to run the gate level tests now.
{{% /notice %}}

## Viewing the design in OpenROAD GUI and KLayout

{{% notice info %}}
If the GUI fails to open and you see error messages about `could not connect to display :0`, you need to give docker
access to your windowing system. This can be done by running `xhost +local:docker` in the terminal.
{{% /notice %}}

To view the hardened design in the OpenROAD GUI, you can use the following command:

```sh
./tt/tt_tool.py --pdk $PDK --open-in-openroad
```

For KLayout, you can use:

```sh
./tt/tt_tool.py --pdk $PDK --open-in-klayout
```

## Exporting the hardened design to a PNG file

Make sure you have the `librsvg2-bin` and `pngquant` packages installed:

```sh
sudo apt install librsvg2-bin pngquant
```

then you can use `tt_tool` to generate a render of the GDS as follows:

```sh
./tt/tt_tool.py --pdk $PDK --create-png
```

The resulting optimised PNG file is called `gds_render.png` (but note that other `gds_render*` intermediate files are also left behind).

## Submitting a locally hardened version of your design

If your design is too large or complex to finish hardening using the GitHub Actions, or if you want to submit a custom
GDS, then you can do so using our [custom GDS GitHub Action](https://github.com/TinyTapeout/tt-gds-action/blob/main/custom_gds/action.yml).
This will package your design into a submission-compatible format, which can then be accepted onto the shuttle.

You need to firstly harden your design, locate the relevant GDS and LEF files, and then commit these into your project
repository. The required GDS and LEF files are typically found at `runs/wokwi/final/gds/` and `runs/wokwi/final/lef/`
(relative to the root of your project).

Now you can update the project workflow to use the custom GDS action. Open `.github/workflows/gds.yaml` and look for the
following section:

```yaml
jobs:
    gds:
        runs-on: ...
        steps:
            - name: checkout repo
            [...]

            - name: Build GDS
            [...]
[...]
```

Replace the `Build GDS` step of the `gds` job with the following, replacing `<EXAMPLE>` with the relevant information:

```yaml
- name: Create and publish the GDS artifact
  uses: TinyTapeout/tt-gds-action/custom_gds@<EXAMPLE>
  with:
    top_module: <EXAMPLE>
    gds_path: gds/<EXAMPLE>.gds
    lef_path: lef/<EXAMPLE>.lef
    verilog_path: src/<EXAMPLE>.lef
    pdk: <EXAMPLE>
```

You can use our analog template workflows for reference, see the [submission templates](/#submission-templates) section
on our homepage and pick the relevant shuttle.

Finally, commit the changes to `gds.yaml` (don't forget to commit your GDS/LEF too) and push them to GitHub.