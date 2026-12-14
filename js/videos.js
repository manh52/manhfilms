// All portfolio content lives here. Sections appear on the page in this order.
// Each video: title, type ("yt" = YouTube id, "drive" = Google Drive file id), id, optional thumb.
// YouTube videos use YouTube's own thumbnail when thumb is left out.
// layout: "two" = 2 columns of wide videos, "four" = 4 columns of vertical videos.
window.SECTIONS = [
  {
    title: "Showcase", layout: "two", videos: [
      { title: "Pre-wedding | Switzerland", type: "yt", id: "rL3EXlisszk", thumb: "assets/videos/video38_thumbnail.jpg" },
      { title: "Commercial review", type: "yt", id: "lY62NZUMIjY", thumb: "assets/videos/video37_thumbnail.jpg" },
      { title: "Creative YouTube content", type: "yt", id: "MNG8SO95Y4g" },
      { title: "Personal project | Instagram", type: "drive", id: "1zssolVYhyQp4D8GPUgR8I-N5GwMvu9fz", thumb: "assets/videos/video01_thumbnail.jpg" }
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
      { title: "Sushi 1", type: "drive", id: "1V5LWim1BGNhB2RaQj0Kk2iAR3zh0l82g", thumb: "assets/videos/video20_thumbnail.jpg" },
      { title: "Portrait video 1", type: "drive", id: "1h9TefqbEBKyI5Ma1g30uqzFaN_PaS2t_", thumb: "assets/videos/video06_thumbnail.jpg" },
      { title: "Sleeping lamp", type: "drive", id: "1VhRB5tfjXJ_SfjicE4GoguzhQk7ir41i", thumb: "assets/videos/video19_thumbnail.jpg" },
      { title: "Sushi process", type: "drive", id: "1uE8x9k6x6cyFMFnkOsSRHKc8-vgDgr0-", thumb: "assets/videos/video17_thumbnail.jpg" },
      { title: "Bar", type: "drive", id: "1Qv3xybfz7hV_uzx2Xp_yWmjmxEUR1mwR", thumb: "assets/videos/video22_thumbnail.jpg" },
      { title: "Portrait video 2", type: "drive", id: "1GL7ZkRmfh3Er1Tk5gJ5puyNNwMM8icoh", thumb: "assets/videos/video18_thumbnail.jpg" },
      { title: "Kitchen", type: "drive", id: "1nxgTYdo4MvTKFy3Lb6w2fkfBxthloBnd", thumb: "assets/videos/video23_thumbnail.jpg" },
      { title: "Sushi 2", type: "drive", id: "14udwxC8pzjaX1WOnGH_Tf8U9UOkXo8Sh", thumb: "assets/videos/video21_thumbnail.jpg" }
    ]
  },
  {
    title: "Personal projects | Instagram", layout: "two", videos: [
      { title: "Breathe", type: "drive", id: "1zssolVYhyQp4D8GPUgR8I-N5GwMvu9fz", thumb: "assets/videos/video01_thumbnail.jpg" },
      { title: "Lauterbrunnen", type: "drive", id: "1fX5a16tEKMf3S-q8EZn7P-QyB_koJWCU", thumb: "assets/videos/video15_thumbnail.jpg" },
      { title: "Why not start filming", type: "drive", id: "1H011SEV6NoyJtQvouiZlfY-xrZ5lGnWA", thumb: "assets/videos/video33_thumbnail.jpg" }
    ]
  }
];

// Contact details. Replace the placeholders, the page shows whatever is here.
window.CONTACT = {
  email: "your-email@example.com",          // TODO: real email
  instagram: "https://instagram.com/",      // TODO: Instagram link
  youtube: "https://youtube.com/"           // TODO: YouTube channel link
};
