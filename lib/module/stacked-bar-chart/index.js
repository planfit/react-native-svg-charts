"use strict";

import React from 'react';
import StackedBarChart from './stacked-bar-chart';
import StackedBarChartGrouped from './stacked-bar-grouped';
import { jsx as _jsx } from "react/jsx-runtime";
const StackedBarChartGate = props => {
  const {
    data
  } = props;
  if (data[0] && Object.prototype.hasOwnProperty.call(data[0], 'data')) {
    return /*#__PURE__*/_jsx(StackedBarChartGrouped, {
      ...props
    });
  }
  return /*#__PURE__*/_jsx(StackedBarChart, {
    ...props
  });
};
export default StackedBarChartGate;
//# sourceMappingURL=index.js.map