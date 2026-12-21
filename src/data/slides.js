// Photos in the hero strip, in order. They are 4:5 portraits (1080 x 1350);
// other shapes work but get cropped to 4:5.
//
// Add a photo: put it in public/slides/ and add a line here.
// `focus` is the CSS object-position: move it if a face gets cropped.
//
// A slide can also be a short video (it plays muted and loops):
//   { type: 'video', src: '/slides/clip.mp4', poster: '/slides/clip.jpg', alt: '...' }

export const SLIDES = [
  {
    type: 'image',
    src: '/slides/jh1.jpg',
    alt: 'Close-up of Jihyo with her hair falling across her face',
    focus: 'center 30%',
  },
  {
    type: 'image',
    src: '/slides/jh2.jpg',
    alt: 'Jihyo in a white T-shirt, looking back over her shoulder',
    focus: 'center 20%',
  },
  {
    type: 'image',
    src: '/slides/jh3.jpg',
    alt: 'Jihyo in a white T-shirt and jeans, looking at the camera',
    focus: 'center 20%',
  },
  {
    type: 'image',
    src: '/slides/jh5.jpg',
    alt: 'Jihyo in a white T-shirt and jeans with her hands at her waist',
    focus: 'center 20%',
  },
]
