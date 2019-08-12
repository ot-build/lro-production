import { combineReducers } from 'redux'

import products from './lunettes'
import verresInfos from './verres'
import marquesInfos from './marques'


export default combineReducers({ products, verresInfos, marquesInfos })
