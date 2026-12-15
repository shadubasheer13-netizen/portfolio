// ✏️ EDIT YOUR CONTENT HERE. The page updates automatically.

export const profile = {
  displayName: "Shadu",
  fullName: "Muhammed Shadin",
  role: "Aspiring Frontend Developer",
  tagline:
    "Coding student, clean design lover. I build websites and photograph everything aesthetic in between.",
  whatsapp: "917593895401", // country code + number, no + or spaces
  email: "shadubasheer13@gmail.com",
  instagram: "shaadin.md",
};

export const about = [
  "Hi, I'm Muhammed Shadin, also known as Shadu.",
  "I'm a creative enthusiast with a growing interest in technology, photography, and digital creativity. Alongside my creative pursuits, I'm also a Mutha'allim, pursuing Islamic knowledge and education.",
  "Islam is an important part of my life. I follow the Shafi'i madhhab and believe in living with faith, sincerity, discipline, and good character.",
  "I enjoy exploring new ideas, learning new skills, and turning inspiration into something meaningful. My interests range from capturing moments through photography and experimenting with visual editing to exploring programming and web development.",
  "This website is my personal space on the internet — a place to share my journey, showcase my work, document what I learn, and connect with people who appreciate creativity.",
  "I'm still growing, learning, and discovering new possibilities, both in my creative journey and in my pursuit of knowledge.",
];

export const hobbies = [
  { emoji: "📸", title: "Photography", text: "Capturing landscapes, skies, nature, and everyday moments." },
  { emoji: "🎨", title: "Photo Editing", text: "Experimenting with colours, composition, and visual storytelling." },
  { emoji: "🎬", title: "Video Editing", text: "Creating cinematic edits and exploring different editing styles." },
  { emoji: "💻", title: "Technology & Coding", text: "Exploring programming, web development, and new technologies." },
  { emoji: "⚽", title: "Football", text: "Enjoying the game, and competitive spirit,even though i am not good" },
  { emoji: "🌸", title: "Anime", text: "Exploring stories, characters, animation, and creative worlds." },
  { emoji: "💪", title: "Calisthenics", text: "Building strength, discipline, and consistency." },
  { emoji: "✨", title: "Creative Exploration", text: "Always curious about learning something new and trying different creative ideas." },
];

export const values = [
  { title: "Faith", text: "Islam is an important part of my life and guides the way I approach it.  " },
  { title: "Authenticity", text: "Being genuine matters more than pretending to be perfect." },
  { title: "Creativity", text: "Good ideas deserve the effort to become reality." },
  { title: "Consistency", text: "Small steps can lead to meaningful progress." },
];

export const journey = [
  { title: "Discovering Creativity", text: "Developed an interest in photography, visual storytelling, and creative editing. Started exploring ways to express ideas through images and videos." },
  { title: "Exploring Technology", text: "Became curious about computers, programming, and how websites and digital experiences are created." },
  { title: "A Journey of Islamic Learning", text: "Pursuing Islamic knowledge as a Mutha'allim, studying and growing in my understanding of Islam while following the Shafi'i madhhab." },
  { title: "Learning & Experimenting", text: "Started exploring coding, web development, and different creative tools while continuously improving my visual skills." },
  { title: "Building My Digital Identity", text: "Started working towards a personal portfolio website to bring my interests, projects, and creative journey together in one place, while opening opportunities for freelance work." },
];

// To add a screenshot: put the image in /public/projects/ and set image: "/projects/name.png"
// To add links: fill github / live. Empty links show a small note instead.
export const projects = [
  {
    title: "KENZZ. (E-commerce)",
    text: "A front-end e-commerce site with clickable shoe listings, a cart, login, and admin features, using json-server as a fake backend.",
    tags: ["React", "json-server"],
    emoji: "👟", bg: "bg-cherry/15", h: "h-48",
    image: "", github: "", live: "", note: "Live demo coming soon",
  },
  {
    title: "Quiz App",
    text: "Answer one question at a time and see your final score. Built to practise React state for question flow and scoring.",
    tags: ["React", "useState"],
    emoji: "🧠", bg: "bg-powder/60", h: "h-36",
    image: "", github: "", live: "", note: "Links coming soon",
  },
  {
    title: "Music Playlist Manager",
    text: "Add and delete songs, mark favourites, and move between pages with React Router.",
    tags: ["React", "React Router"],
    emoji: "🎵", bg: "bg-powder/35", h: "h-40",
    image: "", github: "", live: "", note: "Links coming soon",
  },
  {
    title: "Photo Gallery",
    text: "Upload photos and view them in a responsive grid.",
    tags: ["React", "Tailwind CSS"],
    emoji: "🖼️", bg: "bg-cherry/10", h: "h-44",
    image: "", github: "", live: "", note: "Links coming soon",
  },
];

// Labels: "Comfortable", "Familiar", "Currently Learning". Set levels:false to show plain chips.
export const skillGroups = [
  {
    title: "Programming & Technology", featured: true, levels: true,
    items: [
      { name: "HTML & CSS", level: "Comfortable" },
      { name: "Tailwind CSS", level: "Comfortable" },
      { name: "JavaScript", level: "Familiar" },
      { name: "React", level: "Familiar" },
      { name: "Redux Toolkit", level: "Familiar" },
      { name: "Python", level: "Currently Learning" },
      { name: "Visual Studio Code", level: "Comfortable" },
    ],
  },
  {
    title: "Photography & Visual Creativity", levels: true,
    items: [
      { name: "Mobile Photography", level: "Comfortable" },
      { name: "Composition & Framing", level: "Comfortable" },
      { name: "Visual Storytelling", level: "Familiar" },
      { name: "Creative Direction", level: "Familiar" },
    ],
  },
  {
    title: "Photo Editing", levels: true,
    items: [
      { name: "Snapseed", level: "Comfortable" },
      { name: "Picsart", level: "Comfortable" },
      { name: "Adobe Express", level: "Familiar" },
      { name: "Colour Adjustments", level: "Comfortable" },
    ],
  },
  {
    title: "Video Editing", levels: true,
    items: [
      { name: "Kwai Cut", level: "Comfortable" },
      { name: "Cinematic Editing", level: "Familiar" },
      { name: "Video Transitions", level: "Familiar" },
    ],
  },
  {
    title: "Personal Skills", levels: false,
    items: [
      { name: "Creative Thinking" }, { name: "Attention to Detail" }, { name: "Problem Solving" },
      { name: "Self-Learning" }, { name: "Adaptability" },
    ],
  },
];
