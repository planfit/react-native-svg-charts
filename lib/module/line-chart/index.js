"use strict";

import React from 'react';
import LineChart from './line-chart';
import LineChartGrouped from './line-chart-grouped';
import { jsx as _jsx } from "react/jsx-runtime";
const LineChartGate = props => {
  const {
    data
  } = props;
  if (data[0] && Object.prototype.hasOwnProperty.call(data[0], 'data')) {
    return /*#__PURE__*/_jsx(LineChartGrouped, {
      ...props
    });
  }
  return /*#__PURE__*/_jsx(LineChart, {
    ...props
  });
};
export default LineChartGate;
//# sourceMappingURL=index.js.map