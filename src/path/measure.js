import {Adder} from "d3-array";
import {abs, atan2, cos, radians, sin, sqrt} from "../math.js";
import noop from "../noop.js";

var lengthRing,
    x00,
    y00,
    x0,
    y0;

var lengthStream = {
  point: noop,
  lineStart: function() {
    lengthStream.point = lengthPointFirst;
  },
  lineEnd: function() {
    if (lengthRing) lengthPoint(x00, y00);
    lengthStream.point = noop;
  },
  polygonStart: function() {
    lengthRing = true;
  },
  polygonEnd: function() {
    lengthRing = null;
  },
  projection: null,
  result: function() {
    var length = +lengthSum;
    lengthSum = new Adder();
    return length;
  }
};

var lengthSum = new Adder(),
    lambda0,
    sinPhi0,
    cosPhi0,
    phi0;

function lengthPointFirst(x, y) {
  lengthStream.point = lengthPoint;
  x00 = x0 = x, y00 = y0 = y;
  if (lengthStream.projection) {
    var p = lengthStream.projection.invert([x, y]);
    lambda0 = p[0] * radians, phi0 = p[1] * radians;
    sinPhi0 = sin(phi0), cosPhi0 = cos(phi0);
  }
}

function lengthPoint(x, y) {
  if (lengthStream.projection) {
    var p = lengthStream.projection.invert([x, y]),
        lambda = p[0] * radians,
        phi = p[1] * radians,
        sinPhi = sin(phi),
        cosPhi = cos(phi),
        delta = abs(lambda - lambda0),
        cosDelta = cos(delta),
        sinDelta = sin(delta),
        x_ = cosPhi * sinDelta,
        y_ = cosPhi0 * sinPhi - sinPhi0 * cosPhi * cosDelta,
        z = sinPhi0 * sinPhi + cosPhi0 * cosPhi * cosDelta;
    lengthSum.add(atan2(sqrt(x_ * x_ + y_ * y_), z));
    lambda0 = lambda, sinPhi0 = sinPhi, cosPhi0 = cosPhi, phi0 = phi;
  } else {
    x0 -= x, y0 -= y;
    lengthSum.add(sqrt(x0 * x0 + y0 * y0));
    x0 = x, y0 = y;
  }
}

export default lengthStream;
