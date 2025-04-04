import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const BarGraph = ({ data, xdataKey, ydataKey, height = 250, fontSize = 16, showLegend=true } ) => (
  <ResponsiveContainer width="100%" height={height}>
    <BarChart
      data={data}
      margin={{ top: 20, right: 20, left: 0, bottom: 0 }}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey={xdataKey} tick={{ fontSize }} />
      <YAxis tick={{ fontSize }}/>
      <Tooltip contentStyle={{ fontSize }}/>
      {showLegend && <Legend wrapperStyle={{ fontSize }} />}
      <Bar type="monotone" dataKey={ydataKey} fill="#82ca9d" />
    </BarChart>
  </ResponsiveContainer>
);

export default BarGraph;