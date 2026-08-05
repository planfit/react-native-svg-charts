"use strict";

import React from 'react';
import { G } from 'react-native-svg';
import { jsx as _jsx } from "react/jsx-runtime";
const Extra = ({
  children,
  ...props
}) => {
  return /*#__PURE__*/_jsx(G, {
    children: React.Children.map(children, child => {
      return /*#__PURE__*/React.cloneElement(child, props);
    })
  });
};
export default Extra;
//# sourceMappingURL=extra.js.map