/**
 * AUTO-GENERATED FILE.
 * DO NOT EDIT MANUALLY.
 */

import { createIcon } from './factory';

import CameraSvg from './camera.svg';
import CheckSvg from './check.svg';
import CircleCheckSvg from './circle-check.svg';
import MessagesSquareSvg from './messages-square.svg';
import XSvg from './x.svg';

const Camera = createIcon(CameraSvg);
const Check = createIcon(CheckSvg);
const CircleCheck = createIcon(CircleCheckSvg);
const MessagesSquare = createIcon(MessagesSquareSvg);
const X = createIcon(XSvg);

export const Icons = {
  Camera,
  Check,
  CircleCheck,
  MessagesSquare,
  X,
} as const;

export type IconName =
  | 'Camera'
  | 'Check'
  | 'CircleCheck'
  | 'MessagesSquare'
  | 'X';
