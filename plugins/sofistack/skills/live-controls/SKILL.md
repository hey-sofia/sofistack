---
name: live-controls
description: "Connect physical controls and lights to software so that they feel right: MIDI keyboards, knobs, pads, Stream Decks, gamepads, pedals and smart lights. Use before you add, map or change one, and when a control feels weak, jumps, sticks, or does not match the screen."
---

# Live controls

People use these without looking, often in the middle of something. A control that jumps, sticks or goes missing is worse than none. Plan for sections 2 to 4 before you write the mapping.

## 1. Find out what it really does

1. **Identify the exact model.** Read its USB name, and ask for a photo if two models look alike. A manual for the wrong version looks convincing.
2. **Record it before you write code.** Give the user one short list of things to press, turn and lean on, and save every message with its time. Ask for light, normal and hard presses, and slow and fast turns. Expect a retake.
3. **Write down what it does not send.** A mode button may send nothing, several pads may share one pressure value, and some values come late. Design around that, and say so on the screen.
4. **Ask which browser and system they use.** Many browsers have no WebHID or Web MIDI. A small local server can often talk to the device instead.

Keep the recording as test data.

**Writing to a device** is a change to the user's own setup. Before you do, read [device-test](../device-test/SKILL.md). Back up what is on it, write only to temporary memory where there is some, and check what each write resets.

## 2. Make it feel right

- **Set ranges from the recording,** not from the numbers the format allows. If a normal press only reaches a third of the range, the top two thirds are wasted. People differ, so offer a short setup that learns how hard they press.
- **Knobs must not jump.** A knob's position and the value on the screen drift apart when the mouse, a preset or another page changes the value. Either let the knob take over only once it reaches the value, or send the value back to the device if it can show it.
- **Look for loops.** Changing a device's screen or lights can make it send values or forget its place. Never do it while a control is moving.
- **Changes reach what is already held.** If the tempo or the filter moves, a note that is down should follow.
- **One gesture, one meaning.** If a hit and a lean do different things on one pad, each must be possible without the other.
- **Check both ends.** Drag past them, turn fast, and turn very slowly.

You cannot feel it. After the first version, ask the user to try it, and ask about one quality at a time: too weak, too sudden, too late. If the same complaint comes back twice, record again before you change another number.

## 3. Let go of everything

A held control needs an end, even if the release never arrives. Let go when the device is unplugged, the window loses focus, the connection drops, or the thing being controlled is swapped or closed. Test each one while something is held.

Plugging back in should reconnect by itself, show the right state, and do nothing twice. If two tabs or programs want the device, one has it, and the other says so.

## 4. Show it on the screen

- Show what each control does now, in the same arrangement as on the device. When a mode or a page changes, the picture changes too.
- Keep one list of the commands. The device, the keyboard shortcuts, the labels and the help all read it, and the compiler should complain if a new command is not handled.
- Show when a control is not in use, and why.
- With more than one device, give each a clear job. Ask before the same action lives on two of them.
- Everything can also be done without the device.

Then run [ui-check](../ui-check/SKILL.md).

## 5. Lights

- Nothing may flash more than three times a second, whatever the input does. Enforce it in the last step before the lights, and test that step with the worst input.
- Put the lights back how they were when it stops, crashes or loses the connection.
- Sound and light arrive at different times, so give the user a delay control.
- Start with one light and slow changes.

## 6. Test without the device

Build one pretend device that sends the recorded bytes, and keeps any state that the real one does. Put it in the repo, where every session can use it. It should stand in for the hardware and leave the rest of the code real.

Tests must not be able to reach the user's real device. Lights that change or music that stops in the middle of an evening is not a test result.

A pretend device proves the logic. It does not show feel, loudness, timing in the room, or permissions. Say which checks used it, and give the user one short list to try for real.

**Reply:** what each control does now, what was tried on the real device and what was not, and the one thing to try first.
