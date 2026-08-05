"use strict";

import React from 'react';
import PropTypes from 'prop-types';
import { G, Line } from 'react-native-svg';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const Horizontal = ({
  ticks = [],
  y,
  svg
}) => {
  return /*#__PURE__*/_jsx(G, {
    children: ticks.map(tick => /*#__PURE__*/_jsx(Line, {
      x1: '0%',
      x2: '100%',
      y1: y(tick),
      y2: y(tick),
      strokeWidth: 1,
      stroke: 'rgba(0,0,0,0.2)',
      ...svg
    }, tick))
  });
};
const Vertical = ({
  ticks = [],
  x,
  svg
}) => {
  return /*#__PURE__*/_jsx(G, {
    children: ticks.map((tick, index) => /*#__PURE__*/_jsx(Line, {
      y1: '0%',
      y2: '100%',
      x1: x(tick),
      x2: x(tick),
      strokeWidth: 1,
      stroke: 'rgba(0,0,0,0.2)',
      ...svg
    }, index))
  });
};
const Both = props => {
  return /*#__PURE__*/_jsxs(G, {
    children: [/*#__PURE__*/_jsx(Horizontal, {
      ...props
    }), /*#__PURE__*/_jsx(Vertical, {
      ...props
    })]
  });
};
Vertical.propTypes = {
  x: PropTypes.func,
  dataPoints: PropTypes.array,
  svg: PropTypes.object
};
Horizontal.propTypes = {
  y: PropTypes.func,
  ticks: PropTypes.array
};
Both.propTypes = {
  ...Vertical.propTypes,
  ...Horizontal.propTypes
};
const Direction = {
  VERTICAL: 'VERTICAL',
  HORIZONTAL: 'HORIZONTAL',
  BOTH: 'BOTH'
};
const Grid = ({
  direction,
  ...props
}) => {
  if (direction === Direction.VERTICAL) {
    return /*#__PURE__*/_jsx(Vertical, {
      ...props
    });
  } else if (direction === Direction.HORIZONTAL) {
    return /*#__PURE__*/_jsx(Horizontal, {
      ...props
    });
  } else if (direction === Direction.BOTH) {
    return /*#__PURE__*/_jsx(Both, {
      ...props
    });
  }
  return null;
};
Grid.Direction = Direction;
Grid.propTypes = {
  direction: PropTypes.oneOf(Object.values(Direction)),
  belowChart: PropTypes.bool,
  svg: PropTypes.object
};
Grid.defaultProps = {
  direction: Direction.HORIZONTAL,
  belowChart: true
};
export default Grid;
//# sourceMappingURL=grid.js.map