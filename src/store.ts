import { configureStore } from '@reduxjs/toolkit'
import createSagaMiddleware from 'redux-saga'
import { all } from 'redux-saga/effects'

function* rootSaga() {
  yield all([])
}

const sagaMiddleware = createSagaMiddleware()

export const store = configureStore({
  reducer: (state = {}) => state,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ thunk: false }).concat(sagaMiddleware),
})

sagaMiddleware.run(rootSaga)
