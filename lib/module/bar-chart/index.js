"use strict";

import React from 'react';
import BarChart from './bar-chart';
import BarChartGrouped from './bar-chart-grouped';
import { jsx as _jsx } from "react/jsx-runtime";
const BarChartGate = props => {
  const {
    data
  } = props;
  if (data[0] && Object.prototype.hasOwnProperty.call(data[0], 'data')) {
    return /*#__PURE__*/_jsx(BarChartGrouped, {
      ...props
    });
  }
  return /*#__PURE__*/_jsx(BarChart, {
    ...props
  });
};
export default BarChartGate;
//# sourceMappingURL=index.js.map