# Older changes
## 3.4.1 (2026-11-09)
* (bluefox) Web component: the time of an event always has minutes, so a full hour no longer looks different from "19:45", and a long title ends with "..." instead of being cut off

## 3.4.0 (2026-11-09)
* (bluefox) Added the web component `<iob-fullcalendar>` for Aura, devices and other hosts of web components (`common.webComponents`)
* (bluefox) Added the messages `getEventObjects`, `setEventObject` and `deleteEventObject` for the web component

## 3.3.1 (2026-10-29)
* (@GermanBluefox) Added the admin >= 7.6.17 dependency, the translated name of the admin tab and the uk translations (#557)
* (@GermanBluefox) The adapter timers (`this.setTimeout`/`this.setInterval`) are used instead of the plain ones (#557)
* (@GermanBluefox) Added the message `updateEvent`: move or change an event without deleting and creating it again

## 3.3.0 (2026-10-29)
* (bluefox) Fixed: `addEvent` ignored `type` and `durationSec`, a "double" event was saved as "single"
* (bluefox) Added recurring events to `addEvent`: `recurring` (daily, weekly, monthly, yearly) or an iCal `rrule`
* (bluefox) `deleteEvent` deletes a list of events (`ids`) or all events with a name (`name`)
* (bluefox) Added the messages `getEvent` and `getCommands`, an unknown command answers with the list of the commands
* (bluefox) Documented all messages and parameters in the README

## 3.2.0 (2026-10-29)
* (bluefox) Fixed white screen when adding an event in the vis-2 widget (#444)
* (bluefox) Fixed: the recording of a simulation stopped immediately after the start (#234)
* (bluefox) Fixed: the simulation recorded repeated status updates without a change of the value, e.g. of Tasmota or Sonoff devices (#285, #235)
* (bluefox) Fixed: the subscriptions of a stopped recording were not removed
* (bluefox) Added: the duration of "On/Off" and "Toggle" events can be given in seconds, minutes or hours, e.g. for a push button (#354)
* (bluefox) Added: conditions for events, e.g. do not close the shutter if the door is open (#257)
* (bluefox) Added: calendars can be switched off and on, also with the message `enableCalendar` (#236)

## 3.1.1 (2026-10-29)
* (GermanBluefox) Fixed display of recurring events after DST change (#448)

## 3.1.0 (2026-10-28)
* (bluefox) Added agenda states `events.list/today/tomorrow/next/count/lastChanged`
* (bluefox) Added the messages `addEvent`, `deleteEvent`, `listEvents`, `getEvents` and `getCalendars`, e.g. for voice assistants
* (bluefox) A one-shot event in the past is no longer marked as disabled in memory

## 3.0.5 (2026-10-19)
* (ioBroker-Bot) Adapter requires js-controller >= 6.0.11 now.
* (bluefox) Migrated GUI to vite
* (bluefox) Updated packages

## 3.0.1 (2026-08-05)
* (bluefox) Migrated GUI to React19

## 2.4.5 (2024-09-09)
* (bluefox) Corrected SelectID Dialog

## 2.4.4 (2024-09-09)
* (bluefox) Removed withStyles package

## 2.3.17 (2024-05-26)
* (bluefox) Corrected the simulation

## 2.3.16 (2024-05-25)
* (bluefox) Small UI fixes on widget

## 2.3.10 (2024-05-22)
* (bluefox) Small UI fixes

## 2.3.9 (2024-05-20)
* (bluefox) Corrected vis-2 widget

## 2.3.4 (2023-11-28)
* (bluefox) Corrected monthly events

## 2.3.1 (2023-11-27)
* (bluefox) Packages were updated
* (bluefox) Corrected vis-2 widget

## 2.2.6 (2023-07-27)
* (bluefox) Compatibility with vis-2

## 2.2.2 (2023-06-19)
* (bluefox) Corrected stop of the recording

## 2.2.0 (2023-04-24)
* (bluefox) Added simulation of events

## 2.0.8 (2023-03-24)
* (bluefox) Corrected vis-2 widgets

## 2.0.5 (2023-03-07)
* (bluefox) New material design added
* (bluefox) License changed to MIT
* (bluefox) Allowed deletion of events

## 1.2.0 (2021-12-14)
* (bluefox) Updated to use with js-controller 3.3 and admin 5

## 1.1.0 (2020-01-12)
* (foxriver76) Updated to use with js-controller 2.x

## 1.0.0 (2019-11-17)
* (bluefox) Support for compact mode is added

## 0.2.4 (2017-11-23)
* Translations

## 0.2.3 (2017-11-22)
* (bluefox) Fixed interval settings
* (bluefox) Update fullcalendar library

## 0.2.1 (2017-09-25)
* (bluefox) Fixed error

## 0.2.0 (2017-08-06)
* (bluefox) Support for new admin

## 0.1.1 (2017-07-13)
* (bluefox) Fixed double event by creation

## 0.1.0 (2017-03-20)
* (bluefox) initial commit
