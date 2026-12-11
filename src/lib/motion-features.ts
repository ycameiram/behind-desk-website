import { domMax } from "motion/react";

/**
 * Loaded lazily by MotionProvider so the feature set (layout animations,
 * gestures) stays out of the critical bundle. domMax, not domAnimation: the
 * nav underline and roadmap tabs animate with shared layoutIds.
 */
export default domMax;
