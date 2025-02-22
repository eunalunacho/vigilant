import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const LineGraph = ({ data, xdataKey, ydataKey }) => (
  <ResponsiveContainer width="100%" height={200}>
    <LineChart
      data={data}
      margin={{
        top: 20, right: 30, left: 20, bottom: 5,
      }}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey={xdataKey} />
      <YAxis />
      <Tooltip />
      <Legend />
      <Line type="monotone" dataKey={ydataKey} stroke="#8884d8" />
    </LineChart>
  </ResponsiveContainer>
);

export default LineGraph;
