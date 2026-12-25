# Theory test practice

A revision app for the UK car theory test: daily practice, short lessons, mock tests and progress by topic.
It is a plain web page with no build step. Open `index.html` through any web server, or turn on GitHub Pages for this branch.

- `questions.js` holds the questions, with the correct answer first. Add new ones to the end of a topic only, because saved progress refers to them by position.
- `whynot.js` explains each wrong answer, in the same order.
- Answers are saved in the visitor's own browser. Nothing is sent to a server.

Independent project, not a DVSA product. The questions are original and based on The Highway Code.
Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).
Traffic sign images © Crown copyright.
