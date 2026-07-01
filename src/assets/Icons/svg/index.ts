/**
 * AUTO-GENERATED FILE.
 * DO NOT EDIT MANUALLY.
 */

import { createIcon } from './factory';

import CircleCheckSvg from './circle-check.svg';
import MessagesSquareSvg from './messages-square.svg';
import XSvg from './x.svg';

const CircleCheck = createIcon(CircleCheckSvg);
const MessagesSquare = createIcon(MessagesSquareSvg);
const X = createIcon(XSvg);

export const Icons = {
  CircleCheck,
  MessagesSquare,
  X,
} as const;

export type IconName =
  | 'CircleCheck'
  | 'MessagesSquare'
  | 'X';
