// The helpers the app's global mixin (plugins/mixin.js) gives every component, for those copied components call.
import defaultBg from '../studios/assets/images/default-bg.png';
import genericImage from '../studios/assets/images/generic-image.png';
import profilePic from '../studios/assets/images/profile-pic.svg';

export const mixin = {
  resolveProfilePic: (image?: string | null) => image || profilePic,
  resolveImage: (image?: string | null, generic = false) => image || (generic ? genericImage : defaultBg),
};
