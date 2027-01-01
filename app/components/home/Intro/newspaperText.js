// All the words printed on the newspapers.

// ---- The moving newspaper behind the title ----
// h: banner headline, s: subheading, p: paragraph, b: bold statement, n: archive note
// duration/delay in seconds (negative delay = different starting position)
export const columns = [
  {
    width: 18, duration: 95, delay: -31, direction: "up", size: 1.12,
    blocks: [
      ["h", "A Decade of Engineering and Ideas"],
      ["p", "Every festival begins with a room, a rough schedule and a handful of people convinced that the work of a department deserves an audience. IMPETUS has grown around that conviction. Across ten editions, its purpose has been to bring drawings out of notebooks and set machines upon tables, where they may be questioned, tested and admired."],
      ["n", "Archive note — Edition I, [year to be confirmed]"],
      ["p", "The early pages of any tradition are seldom tidy. Posters are redrawn, rooms are exchanged and the last cable is found minutes before the doors open. What survives is the habit of attempting it again, and of handing the lessons to those who follow."],
      ["s", "From One Batch to the Next"],
      ["p", "Organising knowledge rarely appears in a textbook. It passes between seniors and juniors over corridor conversations, borrowed lists and long evenings spent counting chairs."],
    ],
  },
  {
    width: 21.5, duration: 140, delay: -88, direction: "down", size: 0.95,
    blocks: [
      ["h", "Where Creativity Meets Mechanics"],
      ["p", "A mechanism is an argument made in metal. The lever claims that a small effort may move a large load; the gear train promises speed in exchange for force. At a technical competition such claims are put on trial before a watching room, and no amount of eloquence will turn a shaft that binds."],
      ["b", "The drawing proposes. The workshop disposes."],
      ["p", "Contestants arrive with careful calculations and leave with a longer education in friction, tolerance and alignment. A design that fails in the first round often teaches more than one which passes without incident."],
      ["s", "The Judges' Table"],
      ["p", "Good judging asks more than which entry finished first. Why was this material chosen? What would be altered with another week? The answers reveal the difference between assembling a thing and understanding it."],
    ],
  },
  {
    width: 19, duration: 75, delay: -12, direction: "up", size: 1,
    blocks: [
      ["s", "Notes From the Exhibition Floor"],
      ["p", "Visitors move slowly between the benches. One model pumps water, another walks upon linked legs, a third waits patiently for its battery. Beside each stands its maker, explaining the principle for the twentieth time with undiminished hope."],
      ["h", "The Evolution of Student Innovation"],
      ["p", "Tools have changed and ambitions with them. Hand sketches now sit beside solid models; simulation precedes the saw; printed parts share the table with turned brass. Yet the essential question remains whether the object does what its builder intended."],
      ["n", "Photograph unavailable — caption to be restored"],
      ["p", "Innovation at a student fest need not mean a new law of nature. It may be a cheaper joint, a lighter frame or an honest report of why an idea would not work."],
    ],
  },
  {
    width: 20.5, duration: 170, delay: -121, direction: "down", size: 0.92,
    blocks: [
      ["h", "Ten Editions. Countless Possibilities."],
      ["p", "Workshops occupy the quieter hours of a festival. Around a single bench, a demonstrator opens a casing and names the parts one by one. Questions begin cautiously, then arrive all at once. For many, it is the first time a diagram has acquired weight, noise and the smell of cutting oil."],
      ["s", "Learning by the Hand"],
      ["p", "Measurement, fitting and repair cannot be wholly learned by watching. The participant who strips a thread or misreads a scale has made a useful acquaintance with the limits of haste."],
      ["b", "An exhibition shows. A workshop invites."],
      ["p", "Talks and demonstrations widen the view beyond the syllabus, connecting the classroom with industry, research and the stubborn problems that await both."],
    ],
  },
  {
    width: 21, duration: 115, delay: -57, direction: "up", size: 1.05,
    blocks: [
      ["s", "A Department at Work"],
      ["p", "No single hand raises a festival. Faculty offer counsel, students draft the letters, volunteers watch the doors and alumni send advice from afar. Disagreements are frequent and usually concern time, money or the placement of a banner."],
      ["h", "Impetus — An Archive of Ideas"],
      ["p", "Memory keeps what the official programme omits: the borrowed spanner, the meal taken standing, the applause for a machine that moved barely a metre. These small matters are why former organisers return to the subject so readily."],
      ["n", "Editorial desk — IIEST Shibpur"],
      ["p", "Student leadership is learned under ordinary pressure. One discovers how to ask for help, how to divide a task and how to remain courteous after midnight."],
    ],
  },
  {
    width: 18, duration: 88, delay: -66, direction: "down", size: 0.98,
    blocks: [
      ["h", "The Next Chapter Remains Unwritten"],
      ["p", "IMPETUS X arrives carrying the number ten and the expectations that accompany it. An anniversary invites a backward glance, but a festival of engineering cannot live upon recollection. It must leave room for the untried proposal and the first-year student who has never before explained a design."],
      ["b", "The tenth edition is a beginning, too."],
      ["p", "What the eleventh will inherit depends upon what is recorded now: the plans that held, the ones abandoned and the names of those who did the unnoticed work."],
      ["s", "A Call for Recollections"],
      ["p", "Photographs, programmes and accounts from earlier editions belong in this archive. Dates and results should be entered only when they can be verified."],
    ],
  },
];

// ---- Front pages of editions 1 to 9 ----
// Sample editorial text for prototyping. Replace with verified accounts before launch.
// Optional per edition: photo: "/editions/1.webp"
const rows = [
  ["A Beginning on Borrowed Benches", "A first gathering asks a department to put its ideas on display",
   "Long before the doors opened, the work had already begun in corridors and spare classrooms. Lists were drawn, struck through and drawn again, while a few students argued over where the models should stand.|The purpose was modest and clear: give engineering work an audience. A drawing may satisfy its author, but a machine on a table must answer every visitor who asks how it moves.|What the organisers lacked in precedent they made up in persistence, learning each task by being first to attempt it.",
   "Small Room, Large Questions", "Visitors lingered longest where builders spoke plainly, admitted what had failed and showed what they would change."],
  ["The Doors Open a Second Time", "Returning organisers discover that a repeat is its own test",
   "A first attempt may be forgiven anything. The second is compared, fairly or not, with memory. This edition’s planners began with old notes and a determination to mend what had gone awry.|Schedules were tightened and duties named. Juniors who had once watched from the doorway now carried keys, registers and coils of cable.|In that handover lay the start of a tradition, something larger than any single batch or timetable.",
   "Lessons Carried Forward", "The most valuable inheritance was a plain list of mistakes, written down while they were still fresh."],
  ["Ideas Take a Working Shape", "Sketches give way to linkages, pumps and frames",
   "The talk in the workshop turned from what might be built to what would survive the journey to the arena. Joints were reinforced and spare fasteners pocketed.|Competition sharpened the designs. A lighter frame proved quick but fragile; a heavier one endured and arrived late. Neither lesson could have been taught so well on paper.|Teams left with damaged entries and, very often, with the first outline of a better one.",
   "Notes From the Arena", "A stalled motor drew as large a crowd as any victory, and rather more advice."],
  ["The Machines Take the Floor", "Trials reward patience as much as speed",
   "Before a watching room, each contrivance was asked to perform without excuses. Some advanced steadily; others circled, hesitated or shed a wheel at an inconvenient moment.|Between rounds the benches became repair stations. Rivals lent tools to one another, then returned to their corners to compete in earnest.|The afternoon made a simple case: a design is finished only when it works in the presence of others.",
   "The Judges Ask Why", "Choice of material, method and purpose counted for as much as the final run."],
  ["Halfway to a Decade", "A young custom pauses to look at itself",
   "By a fifth edition, a festival acquires habits. Certain tables are always needed, certain delays expected and certain seniors consulted when the plan unravels.|Habit is useful, yet it can harden. The task before the committee was to keep what served the students and to discard what survived merely because it was familiar.|New voices were invited to question the programme, and their questions proved worth the discomfort.",
   "Old Hands, New Hands", "Experience supplied the warning; newcomers supplied the willingness to try regardless."],
  ["Built by Students, Start to Finish", "Behind every exhibit stands an unnoticed rota",
   "The public sees the models and the prizes. It seldom sees the letter redrafted at midnight, the volunteer guarding a doorway or the careful count of extension boards.|Leadership here was practical. It meant asking for help early, dividing work fairly and remaining courteous when tempers and deadlines met.|These are engineering skills too, though no examination paper records them.",
   "The Quiet Departments", "Design, publicity and logistics held the structure together like well chosen fasteners."],
  ["The Workshop Never Sleeps", "Hands-on sessions draw the curious to the bench",
   "A demonstrator opened a casing and named each part in turn. Questions came slowly at first, then from all sides, as diagrams acquired weight, noise and the smell of oil.|Participants measured, fitted and occasionally stripped a thread. The mistake was noted, the part replaced and the exercise begun again with better care.|Watching informs, but the hand remembers what the eye passes over.",
   "From Lecture to Lathe", "Theory returned to the classroom with a sharper edge after an hour among real components."],
  ["A Tradition in Motion", "The festival widens its conversation",
   "What began within a department increasingly invited the views of those beyond it. Guests, alumni and students from other disciplines brought unfamiliar questions to familiar machines.|A mechanism judged only by its makers may seem complete. Put before a user, it reveals an awkward handle, a hidden cost or a simpler route.|Such exchanges gave invention a destination as well as a method.",
   "Across the Benches", "Electronics, computing and design found common ground wherever something had to move."],
  ["One Short of Ten", "On the eve of a milestone, attention turns to the record",
   "Nine editions leave behind more than programmes. There are photographs without captions, sketches without names and stories told differently by every person present.|Gathering them became a duty. An anniversary would mean little if those who made it possible could no longer be identified.|The next committee inherits both the archive and its blank spaces, with room for work not yet imagined.",
   "A Call to Alumni", "Send dates, names and pictures, so that memory may be checked and set down accurately."],
];

// Shorter desk items that fill out each page.
export const notes = [
  "Registration desks reported the usual mixture of early arrivals and last-minute entries. Organisers advise teams to label their equipment and carry spares.",
  "The exhibition corner asked each team for one plain card: what the object does, how it does it and what remains unsolved.",
  "Volunteers were thanked for moving tables, finding sockets and answering the same question with good humour throughout the day.",
  "A correspondent writes that the best conversations happened after closing, when builders compared failures over cups of tea.",
  "Faculty members encouraged entrants to keep their drawings and calculations, which often prove more useful than trophies.",
  "Lost property includes one spanner, two notebooks and a gear of uncertain origin. Owners may enquire at the desk.",
];

export const editions = rows.map(([headline, deck, body, sideHead, side], i) => ({
  number: i + 1, headline, deck, body: body.split("|"), sideHead, side, photo: null,
}));
