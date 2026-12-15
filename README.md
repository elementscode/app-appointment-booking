![Appointment Booking: The host's upcoming bookings by day. Each booking shows the guest, the meeting type, the time in the guest's zone and buttons to reschedule or cancel.](.github/appointment-booking.png)

# Appointment Booking

An open source appointment booking app for consultants and other people who sell their time, with meeting types, weekly hours, booking pages in each guest's own time zone and emailed calendar invites. Use the appointment booking app as it is, or ask an AI agent such as Claude Code for each change your business needs.

**[Run the appointment booking app on your machine](https://elements.dev/apps/appointment-booking)**

The app's code is open source and MIT licensed. You pay for the Elements tooling, and a free trial gets you started. Need help? Write to hello@elements.dev.

## Features

- **Meeting types.** Create meeting types with a length, a buffer and a description. Each meeting type gets its own booking link, and a host can hide one without deleting it.
- **Weekly hours.** Set the hours for each day of the week in the host's time zone. A guest only sees times inside those hours.
- **Date overrides.** Close a single date or give it different hours than the weekly schedule.
- **Booking pages.** A guest picks a day and a time on the host's page and sees every time in a time zone the guest chooses. A time another guest has just taken disappears from the page.
- **Calendar invites.** The guest receives an email with a calendar file attached when a booking is confirmed, moved or cancelled.
- **Reschedule and cancel.** A guest moves or cancels a booking from the link in the email. The host does the same from the bookings page.

## Elements

You continue building the appointment booking app with your own AI agent and the Elements tooling.

Elements is a build server, full stack framework, Postgres database and deployment, engineered as one system. This appointment booking app is built with these parts of Elements:

- **Channels.** A channel tells every open booking page and bookings page when a host's calendar changes, so a taken time leaves the picker.
- **RPC functions.** The booking page calls server functions to read open times, book, reschedule and cancel.
- **Jobs and cron.** A background job sends each invite email, and a cron line every five minutes sends a reminder for each booking starting within a day.
- **Email.** The confirmation, new time, cancellation and reminder emails, each with a calendar file attached.
- **Sign-in and sessions.** Hosts sign in to manage their meeting types, hours and bookings.
- **Migrations.** SQL files define the tables, the function that computes open times and the sample hosts and bookings.

The build server checks the agent's work as the agent builds: it type checks the server and browser code, applies migrations and reports each error to the agent. A security mistake, such as calling a server-only function from the browser, is a compile error. The agent reads the report and fixes its own mistakes before it tells you a feature is done. The same checks run on every feature you ask for next.
