/* Real-robot trials in the evaluation: 3 tasks x 2 layouts x 3 methods x 3 trials.
   f = clip name in assets/video/real/ (.mp4 and .jpg poster), ok = outcome marked by the operator.
   detail describes the visible result of a featured trial. */
window.REAL_TRIALS = {
 "pen_L1": {
  "ours": [
   {
    "f": "pen_l1_ours_1",
    "ok": false
   },
   {
    "f": "pen_l1_ours_2",
    "detail": "pen in box",
    "ok": true
   },
   {
    "f": "pen_l1_ours_3",
    "ok": false
   }
  ],
  "pi05": [
   {
    "f": "pen_l1_pi05_1",
    "ok": true
   },
   {
    "f": "pen_l1_pi05_2",
    "detail": "pen held outside box",
    "ok": false
   },
   {
    "f": "pen_l1_pi05_3",
    "ok": false
   }
  ],
  "openwam": [
   {
    "f": "pen_l1_openwam_1",
    "ok": false
   },
   {
    "f": "pen_l1_openwam_2",
    "detail": "no contact",
    "ok": false
   },
   {
    "f": "pen_l1_openwam_3",
    "ok": false
   }
  ]
 },
 "pen_L2": {
  "ours": [
   {
    "f": "pen_l2_ours_1",
    "ok": false
   },
   {
    "f": "pen_l2_ours_2",
    "ok": false
   },
   {
    "f": "pen_l2_ours_3",
    "ok": false
   }
  ],
  "pi05": [
   {
    "f": "pen_l2_pi05_1",
    "ok": false
   },
   {
    "f": "pen_l2_pi05_2",
    "ok": false
   },
   {
    "f": "pen_l2_pi05_3",
    "ok": false
   }
  ],
  "openwam": [
   {
    "f": "pen_l2_openwam_1",
    "ok": false
   },
   {
    "f": "pen_l2_openwam_2",
    "ok": false
   },
   {
    "f": "pen_l2_openwam_3",
    "ok": false
   }
  ]
 },
 "cup_L1": {
  "ours": [
   {
    "f": "cup_l1_ours_1",
    "ok": false
   },
   {
    "f": "cup_l1_ours_2",
    "ok": false
   },
   {
    "f": "cup_l1_ours_3",
    "ok": true
   }
  ],
  "pi05": [
   {
    "f": "cup_l1_pi05_1",
    "ok": false
   },
   {
    "f": "cup_l1_pi05_2",
    "ok": true
   },
   {
    "f": "cup_l1_pi05_3",
    "ok": false
   }
  ],
  "openwam": [
   {
    "f": "cup_l1_openwam_1",
    "ok": false
   },
   {
    "f": "cup_l1_openwam_2",
    "ok": false
   },
   {
    "f": "cup_l1_openwam_3",
    "ok": false
   }
  ]
 },
 "cup_L2": {
  "ours": [
   {
    "f": "cup_l2_ours_1",
    "ok": false
   },
   {
    "f": "cup_l2_ours_2",
    "ok": false
   },
   {
    "f": "cup_l2_ours_3",
    "detail": "cup in box",
    "ok": true
   }
  ],
  "pi05": [
   {
    "f": "cup_l2_pi05_1",
    "ok": false
   },
   {
    "f": "cup_l2_pi05_2",
    "ok": false
   },
   {
    "f": "cup_l2_pi05_3",
    "detail": "no grasp",
    "ok": false
   }
  ],
  "openwam": [
   {
    "f": "cup_l2_openwam_1",
    "ok": false
   },
   {
    "f": "cup_l2_openwam_2",
    "ok": false
   },
   {
    "f": "cup_l2_openwam_3",
    "detail": "no lift",
    "ok": false
   }
  ]
 },
 "stack_L1": {
  "ours": [
   {
    "f": "stack_l1_ours_1",
    "detail": "boxes stacked",
    "ok": true
   },
   {
    "f": "stack_l1_ours_2",
    "ok": false
   },
   {
    "f": "stack_l1_ours_3",
    "ok": true
   }
  ],
  "pi05": [
   {
    "f": "stack_l1_pi05_1",
    "detail": "no lift",
    "ok": false
   },
   {
    "f": "stack_l1_pi05_2",
    "ok": false
   },
   {
    "f": "stack_l1_pi05_3",
    "ok": false
   }
  ],
  "openwam": [
   {
    "f": "stack_l1_openwam_1",
    "detail": "no contact",
    "ok": false
   },
   {
    "f": "stack_l1_openwam_2",
    "ok": false
   },
   {
    "f": "stack_l1_openwam_3",
    "ok": false
   }
  ]
 },
 "stack_L2": {
  "ours": [
   {
    "f": "stack_l2_ours_1",
    "ok": false
   },
   {
    "f": "stack_l2_ours_2",
    "ok": false
   },
   {
    "f": "stack_l2_ours_3",
    "ok": false
   }
  ],
  "pi05": [
   {
    "f": "stack_l2_pi05_1",
    "ok": false
   },
   {
    "f": "stack_l2_pi05_2",
    "ok": false
   },
   {
    "f": "stack_l2_pi05_3",
    "ok": false
   }
  ],
  "openwam": [
   {
    "f": "stack_l2_openwam_1",
    "ok": false
   },
   {
    "f": "stack_l2_openwam_2",
    "ok": false
   },
   {
    "f": "stack_l2_openwam_3",
    "ok": false
   }
  ]
 }
};
