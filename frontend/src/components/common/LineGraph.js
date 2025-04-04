import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer
} from 'recharts';

const LineGraph = ({ data, xdataKey, ydataKey, height = 250, fontSize = 16, showLegend=true}) => (
  <ResponsiveContainer width="100%" height={height}>
    <LineChart
      data={data}
      margin={{ top: 20, right: 20, left: 0, bottom: 0 }}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey={xdataKey} tick={{ fontSize }} />
      <YAxis tick={{ fontSize }} />
      <Tooltip contentStyle={{ fontSize }} />
      {showLegend && <Legend wrapperStyle={{ fontSize }} />}
      <Line type="monotone" dataKey={ydataKey} stroke="#8884d8" />
    </LineChart>
  </ResponsiveContainer>
);

export default LineGraph;
