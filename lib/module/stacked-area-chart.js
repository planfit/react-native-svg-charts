"use strict";

import PropTypes from 'prop-types';
import * as array from 'd3-array';
import * as scale from 'd3-scale';
import * as shape from 'd3-shape';
import React, { PureComponent } from 'react';
import { View } from 'react-native';
import { Svg } from 'react-native-svg';
import Path from './animated-path';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
class AreaStack extends PureComponent {
  static extractDataPoints(data, keys, order = shape.stackOrderNone, offset = shape.stackOffsetNone) {
    const series = shape.stack().keys(keys).order(order).offset(offset)(data);

    //double merge arrays to extract just the values
    return array.merge(array.merge(series));
  }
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
      data,
      keys,
      colors,
      animate,
      animationDuration,
      style,
      curve,
      numberOfTicks,
      contentInset: {
        top = 0,
        bottom = 0,
        left = 0,
        right = 0
      },
      gridMin,
      gridMax,
      children,
      offset,
      order,
      svgs,
      xAccessor,
      xScale,
      clampY,
      clampX
    } = this.props;
    const {
      height,
      width
    } = this.state;
    if (data.length === 0) {
      return /*#__PURE__*/_jsx(View, {
        style: style
      });
    }
    const series = shape.stack().keys(keys).order(order).offset(offset)(data);

    //double merge arrays to extract just the yValues
    const yValues = array.merge(array.merge(series));
    const xValues = data.map((item, index) => xAccessor({
      item,
      index
    }));
    const yExtent = array.extent([...yValues, gridMin, gridMax]);
    const xExtent = array.extent(xValues);
    const {
      yMin = yExtent[0],
      yMax = yExtent[1],
      xMin = xExtent[0],
      xMax = xExtent[1]
    } = this.props;

    //invert range to support svg coordinate system
    const y = scale.scaleLinear().domain([yMin, yMax]).range([height - bottom, top]).clamp(clampY);
    const x = xScale().domain([xMin, xMax]).range([left, width - right]).clamp(clampX);
    const ticks = y.ticks(numberOfTicks);
    const areas = series.map((serie, index) => {
      const path = shape.area().x((d, index) => x(xAccessor({
        item: d.data,
        index
      }))).y0(d => y(d[0])).y1(d => y(d[1])).curve(curve)(data.map((_, index) => serie[index]));
      return {
        path,
        key: keys[index],
        color: colors[index]
      };
    });
    const extraProps = {
      x,
      y,
      width,
      height,
      ticks,
      areas
    };
    return /*#__PURE__*/_jsx(View, {
      style: style,
      children: /*#__PURE__*/_jsx(View, {
        style: {
          flex: 1
        },
        onLayout: event => this._onLayout(event),
        children: height > 0 && width > 0 && /*#__PURE__*/_jsxs(Svg, {
          style: {
            height,
            width
          },
          children: [React.Children.map(children, child => {
            if (child && child.props.belowChart) {
              return /*#__PURE__*/React.cloneElement(child, extraProps);
            }
            return null;
          }), areas.map((area, index) => /*#__PURE__*/_jsx(Path, {
            fill: area.color,
            ...svgs[index],
            animate: animate,
            animationDuration: animationDuration,
            d: area.path
          }, area.key)), React.Children.map(children, child => {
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
AreaStack.propTypes = {
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
  keys: PropTypes.arrayOf(PropTypes.string).isRequired,
  colors: PropTypes.arrayOf(PropTypes.string).isRequired,
  svgs: PropTypes.arrayOf(PropTypes.object),
  offset: PropTypes.func,
  order: PropTypes.func,
  style: PropTypes.any,
  animate: PropTypes.bool,
  animationDuration: PropTypes.number,
  contentInset: PropTypes.shape({
    top: PropTypes.number,
    left: PropTypes.number,
    right: PropTypes.number,
    bottom: PropTypes.number
  }),
  numberOfTicks: PropTypes.number,
  showGrid: PropTypes.bool,
  xScale: PropTypes.func,
  xAccessor: PropTypes.func,
  yMin: PropTypes.any,
  yMax: PropTypes.any,
  xMin: PropTypes.any,
  xMax: PropTypes.any,
  clampX: PropTypes.bool,
  clampY: PropTypes.bool
};
AreaStack.defaultProps = {
  curve: shape.curveLinear,
  offset: shape.stackOffsetNone,
  order: shape.stackOrderNone,
  svgs: [],
  strokeWidth: 2,
  contentInset: {},
  numberOfTicks: 10,
  showGrid: true,
  xScale: scale.scaleLinear,
  xAccessor: ({
    index
  }) => index
};
export default AreaStack;
//# sourceMappingURL=stacked-area-chart.js.map