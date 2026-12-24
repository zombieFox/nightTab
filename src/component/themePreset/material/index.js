import { state } from '../../state';

import { convertColor } from '../../../utility/convertColor';

// soft tinted surfaces, large corners and one accent, all made from a single colour
// these follow the system light or dark mode
const tonal = ({ name, hue, saturation, accent }) => {

  const base = state.get.default().theme;

  return {
    name: name,
    color: { range: { primary: { h: hue, s: saturation } }, contrast: { start: 10, end: 95 } },
    accent: { hsl: accent, rgb: convertColor.hsl.rgb(accent) },
    font: { display: { name: 'Outfit', weight: 500, style: 'normal' }, ui: { name: 'Roboto', weight: 400, style: 'normal' } },
    background: base.background,
    radius: 175,
    shadow: 25,
    style: 'system',
    shade: { opacity: 40, blur: 0 },
    opacity: { general: 100 },
    layout: base.layout,
    header: base.header,
    bookmark: base.bookmark,
    group: base.group,
    toolbar: base.toolbar
  };

};

// the same shapes on a gradient, always dark
const gradient = ({ name, hue, saturation, accent, start, end, angle }) => {

  const preset = tonal({ name: name, hue: hue, saturation: saturation, accent: accent });

  preset.style = 'dark';

  preset.color.contrast = { start: 14, end: 80 };

  preset.background.type = 'gradient';

  preset.background.gradient = {
    angle: angle,
    start: { hsl: start, rgb: convertColor.hsl.rgb(start) },
    end: { hsl: end, rgb: convertColor.hsl.rgb(end) }
  };

  preset.bookmark.item.opacity = 60;

  preset.toolbar.opacity = 60;

  preset.group.toolbar.opacity = 60;

  preset.header.search.opacity = 60;

  return preset;

};

// see through surfaces on a bundled wallpaper
const glass = ({ name, hue, saturation, contrast, accent, style, image, opacity }) => {

  const preset = tonal({ name: name, hue: hue, saturation: saturation, accent: accent });

  preset.style = style;

  preset.glass = true;

  preset.radius = 200;

  preset.color.contrast = contrast;

  preset.font = { display: { name: 'Inter', weight: 600, style: 'normal' }, ui: { name: 'Inter', weight: 500, style: 'normal' } };

  preset.background.type = 'image';

  preset.background.image.url = image;

  preset.opacity.general = opacity;

  preset.bookmark.item.opacity = opacity;

  preset.toolbar.opacity = opacity;

  preset.group.toolbar.opacity = opacity;

  preset.header.search.opacity = opacity;

  return preset;

};

export const material = [
  glass({ name: 'Liquid', hue: 215, saturation: 45, contrast: { start: 10, end: 98 }, accent: { h: 222, s: 88, l: 42 }, style: 'light', image: 'wallpaper/liquid.jpg', opacity: 24 }),
  glass({ name: 'Liquid Night', hue: 235, saturation: 35, contrast: { start: 9, end: 90 }, accent: { h: 196, s: 96, l: 76 }, style: 'dark', image: 'wallpaper/liquid-night.jpg', opacity: 22 }),
  tonal({ name: 'Lilac', hue: 262, saturation: 24, accent: { h: 262, s: 52, l: 60 } }),
  tonal({ name: 'Sage', hue: 135, saturation: 14, accent: { h: 142, s: 32, l: 45 } }),
  tonal({ name: 'Lagoon', hue: 188, saturation: 24, accent: { h: 189, s: 70, l: 38 } }),
  tonal({ name: 'Glacier', hue: 214, saturation: 28, accent: { h: 215, s: 72, l: 56 } }),
  tonal({ name: 'Rosewater', hue: 345, saturation: 20, accent: { h: 343, s: 56, l: 58 } }),
  tonal({ name: 'Apricot', hue: 22, saturation: 26, accent: { h: 20, s: 74, l: 54 } }),
  tonal({ name: 'Butter', hue: 46, saturation: 24, accent: { h: 43, s: 78, l: 45 } }),
  tonal({ name: 'Graphite', hue: 220, saturation: 4, accent: { h: 220, s: 8, l: 52 } }),
  gradient({ name: 'Aurora', hue: 190, saturation: 32, accent: { h: 160, s: 72, l: 58 }, angle: 150, start: { h: 168, s: 58, l: 26 }, end: { h: 262, s: 48, l: 22 } }),
  gradient({ name: 'Dusk', hue: 285, saturation: 26, accent: { h: 24, s: 92, l: 64 }, angle: 170, start: { h: 262, s: 44, l: 26 }, end: { h: 14, s: 58, l: 42 } }),
  gradient({ name: 'Trench', hue: 212, saturation: 42, accent: { h: 192, s: 86, l: 58 }, angle: 180, start: { h: 204, s: 66, l: 30 }, end: { h: 224, s: 62, l: 11 } }),
  gradient({ name: 'Orchid', hue: 315, saturation: 26, accent: { h: 322, s: 80, l: 70 }, angle: 135, start: { h: 324, s: 46, l: 34 }, end: { h: 248, s: 46, l: 26 } })
];
