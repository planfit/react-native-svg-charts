"use strict";

import React, { PureComponent } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import * as shape from 'd3-shape';
import Path from './animated-path';
import Svg, { G } from 'react-native-svg';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
class ProgressCircle extends PureComponent {
  state = {
    height: 0,
    width: 0
  };
  _onLayout(event) {
    const {
      nativeEvent: {
        layout: {
          height,
          width
        }
      }
    } = event;
    this.setState({
      height,
      width
    });
  }
  render() {
    const {
      style,
      progressColor,
      backgroundColor,
      strokeWidth,
      startAngle,
      endAngle,
      animate,
      animateDuration,
      children,
      cornerRadius
    } = this.props;
    let {
      progress
    } = this.props;
    const {
      height,
      width
    } = this.state;
    const outerDiameter = Math.min(width, height);
    if (!isFinite(progress) || isNaN(progress)) {
      progress = 0;
    }

    // important order to have progress render over "rest"
    const data = [{
      key: 'rest',
      value: 1 - progress,
      color: backgroundColor
    }, {
      key: 'progress',
      value: progress,
      color: progressColor
    }];
    const pieSlices = shape.pie().value(d => d.value).sort(a => a.key === 'rest' ? 1 : -1).startAngle(startAngle).endAngle(endAngle)(data);
    const arcs = pieSlices.map((slice, index) => ({
      ...data[index],
      ...slice,
      path: shape.arc().outerRadius(outerDiameter / 2) // Radius of the pie
      .innerRadius(outerDiameter / 2 - strokeWidth) // Inner radius: to create a donut or pie
      .startAngle(index === 0 ? startAngle : slice.startAngle).endAngle(index === 0 ? endAngle : slice.endAngle).cornerRadius(cornerRadius)()
    }));
    const extraProps = {
      width,
      height
    };
    return /*#__PURE__*/_jsx(View, {
      style: style,
      onLayout: event => this._onLayout(event),
      children: height > 0 && width > 0 && /*#__PURE__*/_jsx(Svg, {
        style: {
          height,
          width
        },
        children: /*#__PURE__*/_jsxs(G, {
          x: width / 2,
          y: height / 2,
          children: [React.Children.map(children, child => {
            if (child && child.props.belowChart) {
              return /*#__PURE__*/React.cloneElement(child, extraProps);
            }
            return null;
          }), arcs.map((shape, index) => {
            return /*#__PURE__*/_jsx(Path, {
              fill: shape.color,
              d: shape.path,
              animate: animate,
              animationDuration: animateDuration
            }, index);
          }), React.Children.map(children, child => {
            if (child && !child.props.belowChart) {
              return /*#__PURE__*/React.cloneElement(child, extraProps);
            }
            return null;
          })]
        })
      })
    });
  }
}
ProgressCircle.propTypes = {
  progress: PropTypes.number.isRequired,
  style: PropTypes.any,
  progressColor: PropTypes.any,
  backgroundColor: PropTypes.any,
  strokeWidth: PropTypes.number,
  startAngle: PropTypes.number,
  endAngle: PropTypes.number,
  animate: PropTypes.bool,
  cornerRadius: PropTypes.number,
  animateDuration: PropTypes.number
};
ProgressCircle.defaultProps = {
  progressColor: 'black',
  backgroundColor: '#ECECEC',
  strokeWidth: 5,
  startAngle: 0,
  endAngle: Math.PI * 2,
  cornerRadius: 45
};
export default ProgressCircle;
//# sourceMappingURL=progress-circle.js.map