// All portfolio content lives here. Sections appear on the page in this order.
// Each video: title, type ("mp4" = file in assets/media, "yt" = YouTube id, "drive" = Google Drive file id), src or id, optional thumb.
// YouTube videos use YouTube's own thumbnail when thumb is left out.
// layout: "two" = 2 columns of wide videos, "four" = 4 columns of vertical videos.
window.SECTIONS = [
  {
    title: "Showcase", layout: "two", videos: [
      { title: "Pre-wedding | Switzerland", type: "yt", id: "rL3EXlisszk", thumb: "assets/videos/video38_thumbnail.jpg" },
      { title: "Commercial review", type: "yt", id: "lY62NZUMIjY", thumb: "assets/videos/video37_thumbnail.jpg" },
      { title: "Creative YouTube content", type: "yt", id: "MNG8SO95Y4g" },
      { title: "A day in Melbourne", type: "mp4", src: "assets/media/melbourne.mp4", thumb: "assets/media/melbourne-cover.jpg" }
    ]
  },
  {
    title: "Social content | YouTube", layout: "two", videos: [
      { title: "Grocery shopping", type: "yt", id: "MGRp_rzO8T4" },
      { title: "A school day", type: "yt", id: "a6s4RPqB8g0" },
      { title: "Doing laundry", type: "yt", id: "MNG8SO95Y4g" },
      { title: "The dream", type: "yt", id: "Fu_qjPifMMw" }
    ]
  },
  {
    title: "Wedding film", layout: "two", videos: [
      { title: "Pre-wedding | Switzerland", type: "yt", id: "rL3EXlisszk", thumb: "assets/videos/video13_thumbnail.jpg" },
      { title: "Pre-wedding | Lake Como", type: "yt", id: "xMfEhZIr9hY", thumb: "assets/videos/video30_thumbnail.jpg" },
      { title: "Wedding | Berlin", type: "yt", id: "uPcRsBFfoNg", thumb: "assets/videos/video14_thumbnail.jpg" },
      { title: "Wedding | Praha", type: "yt", id: "hmNVZBi4yrw", thumb: "assets/videos/video31_thumbnail.jpg" }
    ]
  },
  {
    title: "Shorts", layout: "four", videos: [
      { title: "Sushi 1", type: "mp4", src: "assets/media/sushi-1.mp4", thumb: "assets/media/sushi-1.jpg" },
      { title: "My Hà 1", type: "mp4", src: "assets/media/my-ha-1.mp4", thumb: "assets/media/my-ha-1.jpg" },
      { title: "Sleeping lamp", type: "mp4", src: "assets/media/sleeping-lamp.mp4", thumb: "assets/media/sleeping-lamp.jpg" },
      { title: "Sushi steps", type: "mp4", src: "assets/media/sushi-steps.mp4", thumb: "assets/media/sushi-steps.jpg" },
      { title: "Bar", type: "mp4", src: "assets/media/bar.mp4", thumb: "assets/media/bar.jpg" },
      { title: "My Hà 2", type: "mp4", src: "assets/media/my-ha-2.mp4", thumb: "assets/media/my-ha-2.jpg" },
      { title: "Kitchen 1", type: "mp4", src: "assets/media/kitchen-1.mp4", thumb: "assets/media/kitchen-1.jpg" },
      { title: "Kitchen 2", type: "mp4", src: "assets/media/kitchen-2.mp4", thumb: "assets/media/kitchen-2.jpg" },
      { title: "Sushi 2", type: "mp4", src: "assets/media/sushi-2.mp4", thumb: "assets/media/sushi-2.jpg" }
    ]
  },
  {
    title: "Personal projects | Instagram", layout: "two", videos: [
      { title: "A day in Melbourne", type: "mp4", src: "assets/media/melbourne.mp4", thumb: "assets/media/melbourne-cover.jpg" },
      { title: "Reading", type: "mp4", src: "assets/media/reading.mp4", thumb: "assets/media/reading.jpg" },
      { title: "Hangout", type: "mp4", src: "assets/media/hangout.mp4", thumb: "assets/media/hangout.jpg" },
      { title: "Breathe", type: "drive", id: "1zssolVYhyQp4D8GPUgR8I-N5GwMvu9fz", thumb: "assets/videos/video01_thumbnail.jpg" },
      { title: "Lauterbrunnen", type: "drive", id: "1fX5a16tEKMf3S-q8EZn7P-QyB_koJWCU", thumb: "assets/videos/video15_thumbnail.jpg" },
      { title: "Why not start filming", type: "drive", id: "1H011SEV6NoyJtQvouiZlfY-xrZ5lGnWA", thumb: "assets/videos/video33_thumbnail.jpg" }
    ]
  }
];

// Contact details. Replace the placeholders, the page shows whatever is here.
window.CONTACT = {
  email: "dqtruongg@gmail.com",
  instagram: "https://www.instagram.com/manhfilms_/",
  youtube: "https://www.youtube.com/@manhtruongg"
};
