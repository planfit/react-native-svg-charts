"use strict";

import React from 'react';
import { G } from 'react-native-svg';
import { jsx as _jsx } from "react/jsx-runtime";
const Decorator = ({
  children,
  data,
  ...props
}) => {
  return /*#__PURE__*/_jsx(G, {
    children: React.Children.map(children, child => {
      return data.map((value, index) => /*#__PURE__*/React.cloneElement(child, {
        value,
        index,
        ...props
      }));
    })
  });
};
export default Decorator;
//# sourceMappingURL=decorator.js.map