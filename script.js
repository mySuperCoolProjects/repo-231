const fileName = 'k4VQms5WCaLswNZD';

function r2d(r) {
  return r * (180 / Math.PI);
}
function d2r(d) {
  return d * (Math.PI / 180);
}
function objectArray(all, name) {
  return all.filter(item => item.name == name);
}
function getDuplicateNameObjects(app, obj, name) {
  if (new RegExp(name).test(obj.name)) {
    return true;
  }
}

const timelineObject = {
  repeat: -1,
  defaults: {
    ease: 'elastic(0.5, 0.43)',
    duration: 1
  }
};
import { Application } from 'https://esm.sh/@splinetool/runtime';
const canvas = document.getElementById('canvas3d');
const app = new Application(canvas);
app
  .load(`https://prod.spline.design/${fileName}/scene.splinecode`)
  .then(() => {});
