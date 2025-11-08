import { Button } from 'antd';
import styled from 'styled-components';

export const GasAccountRedBorderedButton = styled(Button)`
  height: 48px;
  font-size: 15px;
  font-style: normal;
  font-weight: 500;
  background-color: transparent;
  color: var(--r-red-default, #e34935);
  border: 1px solid var(--r-red-default, #e34935);

  &:hover {
    background: var(--r-red-light, #fff2f0);
    color: var(--r-red-default, #e34935);
    border: 1px solid var(--r-red-default, #e34935);
  }

  &:focus {
    background-color: transparent;
    color: var(--r-red-default, #e34935);
    border: 1px solid var(--r-red-default, #e34935);
  }

  &:hover:before {
    background-color: transparent;
  }

  &::before {
    transition: none;
    background-color: transparent;
  }
`;

export const GasAccountBlueBorderedButton = styled(Button)`
  height: 48px;
  font-size: 15px;
  font-style: normal;
  font-weight: 500;
  background-color: transparent;
  color: var(--r-green-default, #15f5ba);
  border: 1px solid #58c66945;

  &:focus {
    background-color: transparent;
    color: var(--r-green-default, #15f5ba);
    border: 1px solid #58c66945;
  }

  &:hover {
    background: #58c66945;
    color: var(--r-green-default, #15f5ba);
    border: 1px solid #58c66945;
  }

  &:hover:before {
    background-color: transparent;
  }

  &::before {
    transition: none;
    background-color: transparent;
  }
  &.ant-btn[disabled],
  &.ant-btn[disabled]:hover,
  &.ant-btn[disabled]:focus,
  &.ant-btn[disabled]:active {
    background-color: transparent;
    color: var(--r-green-default, #15f5ba);
    border: 1px solid #58c66945;
  }
`;
