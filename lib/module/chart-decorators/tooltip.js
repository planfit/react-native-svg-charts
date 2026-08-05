"use strict";

import PropTypes from 'prop-types';
import React from 'react';
import { Circle, G, Line, Rect, Text } from 'react-native-svg';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const Tooltip = ({
  x,
  y,
  value,
  index,
  height,
  text,
  stroke,
  pointStroke
}) => {
  return /*#__PURE__*/_jsxs(G, {
    children: [/*#__PURE__*/_jsx(Line, {
      x1: x(index),
      y1: height,
      x2: x(index),
      y2: 20,
      stroke: stroke
    }), /*#__PURE__*/_jsx(Circle, {
      cx: x(index),
      cy: y(value),
      r: 4,
      stroke: pointStroke,
      strokeWidth: 2,
      fill: 'white'
    }), /*#__PURE__*/_jsxs(G, {
      x: x(index) < 40 ? 40 : x(index),
      y: 10,
      children: [/*#__PURE__*/_jsx(Rect, {
        x: -40,
        y: 1,
        width: 80,
        height: 20,
        fill: 'rgba(0, 0, 0, 0.2)',
        rx: 2,
        ry: 2
      }), /*#__PURE__*/_jsx(Rect, {
        x: -40,
        y: 0,
        width: 80,
        height: 20,
        fill: 'white',
        rx: 2,
        ry: 2
      }), /*#__PURE__*/_jsx(Text, {
        fontSize: "12",
        textAnchor: "middle",
        children: text
      })]
    })]
  });
};
Tooltip.propTypes = {
  x: PropTypes.func.isRequired,
  y: PropTypes.func.isRequired,
  value: PropTypes.number,
  index: PropTypes.number,
  height: PropTypes.number,
  stroke: PropTypes.string,
  pointStroke: PropTypes.string,
  text: PropTypes.string
};
export default Tooltip;
//# sourceMappingURL=tooltip.js.map