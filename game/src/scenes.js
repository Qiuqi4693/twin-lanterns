/* Twin Lanterns — the five scenes and where their differences hide.
   Each difference names the spot (x, y in the 600×480 picture), how
   forgiving a click there is (r), and a label revealed once found. */
(function () {
  'use strict';
  var SD = window.SD;

  SD.LEVELS = [
    {
      name: 'Lantern Harbor',
      place: 'Dusk at the little harbour',
      time: 180,
      hints: 3,
      paint: SD.paintHarbor,
      diffs: [
        { id: 'moon', x: 512, y: 68, r: 40, label: 'The moon turned into a crescent' },
        { id: 'gull', x: 392, y: 96, r: 34, label: 'A gull flew away' },
        { id: 'lantern', x: 298, y: 84, r: 34, label: 'The amber lantern turned teal' },
        { id: 'lighthouse', x: 84, y: 234, r: 38, label: 'A lighthouse stripe turned blue' },
        { id: 'window', x: 471, y: 266, r: 32, label: 'A harbour window went dark' },
        { id: 'flag', x: 330, y: 250, r: 34, label: 'The sail pennant changed colour' },
        { id: 'boat-lantern', x: 528, y: 358, r: 36, label: 'The fishing boat lost its lantern' },
        { id: 'buoy', x: 150, y: 402, r: 34, label: 'The buoy turned green' }
      ]
    },
    {
      name: 'Bakery Lane',
      place: 'Morning, and the bread is warm',
      time: 180,
      hints: 3,
      paint: SD.paintBakery,
      diffs: [
        { id: 'bunting', x: 300, y: 118, r: 34, label: 'A bunting flag turned purple' },
        { id: 'clock', x: 92, y: 196, r: 42, label: 'The tower clock tells another time' },
        { id: 'sign', x: 252, y: 283, r: 34, label: 'The croissant left the bakery sign' },
        { id: 'awning', x: 313, y: 326, r: 36, label: 'An awning stripe turned blue' },
        { id: 'apple', x: 500, y: 240, r: 32, label: 'One apple turned golden' },
        { id: 'bicycle', x: 188, y: 384, r: 36, label: 'The bicycle flowers changed colour' },
        { id: 'cat', x: 374, y: 374, r: 34, label: 'The cat swapped its scarf' },
        { id: 'lamp', x: 575, y: 290, r: 36, label: 'The street lamp went out' }
      ]
    },
    {
      name: 'Firefly Camp',
      place: 'A tent, a fire, and a thousand sparks',
      time: 170,
      hints: 3,
      paint: SD.paintCamp,
      diffs: [
        { id: 'star', x: 138, y: 78, r: 38, label: 'The guiding star vanished' },
        { id: 'lights', x: 196, y: 194, r: 34, label: 'A string-light bulb turned violet' },
        { id: 'owl', x: 512, y: 146, r: 40, label: 'The owl left its branch' },
        { id: 'tent', x: 154, y: 370, r: 38, label: 'The tent patch changed colour' },
        { id: 'kettle', x: 392, y: 350, r: 38, label: 'The kettle turned pink' },
        { id: 'mug', x: 329, y: 426, r: 34, label: 'The cocoa mug turned purple' },
        { id: 'backpack', x: 475, y: 404, r: 38, label: 'The backpack flap turned yellow' },
        { id: 'mushroom', x: 104, y: 424, r: 38, label: 'The big mushroom turned teal' }
      ]
    },
    {
      name: 'Sunlit Greenhouse',
      place: 'Glass, leaves and lazy sunshine',
      time: 165,
      hints: 3,
      paint: SD.paintGreenhouse,
      diffs: [
        { id: 'pane', x: 188, y: 92, r: 44, label: 'A glass pane turned rose' },
        { id: 'hanging', x: 300, y: 82, r: 40, label: 'The hanging blooms turned blue' },
        { id: 'butterfly', x: 438, y: 196, r: 40, label: 'The butterfly changed its wings' },
        { id: 'bird', x: 548, y: 182, r: 38, label: 'The birdhouse tenant flew away' },
        { id: 'sunflower', x: 78, y: 252, r: 46, label: 'The tall sunflower turned cream' },
        { id: 'tomato', x: 540, y: 322, r: 36, label: 'A tomato went missing' },
        { id: 'can', x: 176, y: 430, r: 42, label: 'The watering can turned red' },
        { id: 'frog', x: 262, y: 442, r: 38, label: 'The frog hopped away' },
        { id: 'cat', x: 466, y: 444, r: 36, label: 'The cat’s bell changed colour' }
      ]
    },
    {
      name: 'Snowfall Village',
      place: 'Aurora skies and first snow',
      time: 160,
      hints: 3,
      paint: SD.paintSnow,
      diffs: [
        { id: 'star', x: 160, y: 72, r: 42, label: 'The shooting star vanished' },
        { id: 'smoke', x: 328, y: 196, r: 40, label: 'The chimney smoke stopped' },
        { id: 'bauble', x: 96, y: 252, r: 34, label: 'A tree bauble turned teal' },
        { id: 'wreath', x: 272, y: 342, r: 38, label: 'The door wreath is gone' },
        { id: 'window', x: 309, y: 332, r: 36, label: 'A cabin window went dark' },
        { id: 'lamp', x: 369, y: 322, r: 38, label: 'The village lamp went out' },
        { id: 'scarf', x: 492, y: 340, r: 40, label: 'The snowman swapped its scarf' },
        { id: 'gift', x: 153, y: 415, r: 38, label: 'The gift ribbon changed colour' },
        { id: 'sled', x: 241, y: 432, r: 42, label: 'The sled turned blue' },
        { id: 'fox', x: 552, y: 428, r: 46, label: 'The little fox slipped away' }
      ]
    }
  ];
})();
