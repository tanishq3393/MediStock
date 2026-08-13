import {
  getTransfers,
  createTransfer,
  updateTransferStatus,
} from "./api";

/* Get all transfer requests */
export const fetchTransfers = async () => {
  return await getTransfers();
};

/* Create a new transfer request */
export const requestTransfer = async (
  transferData
) => {
  return await createTransfer(
    transferData
  );
};

/* Update transfer status */
export const changeTransferStatus = async (
  id,
  status
) => {
  return await updateTransferStatus(
    id,
    status
  );
};

/* Accept transfer */
export const acceptTransfer = async (
  id
) => {
  return await changeTransferStatus(
    id,
    "Accepted"
  );
};

/* Reject transfer */
export const rejectTransfer = async (
  id
) => {
  return await changeTransferStatus(
    id,
    "Rejected"
  );
};

/* Complete transfer */
export const completeTransfer = async (
  id
) => {
  return await changeTransferStatus(
    id,
    "Completed"
  );
};

/*
  Find whether a transfer can be suggested.

  A transfer can be suggested when:
  - Source hospital has excess stock
  - Destination hospital has a shortage
*/
export const canSuggestTransfer = (
  sourceStock,
  minimumStock,
  requiredQuantity
) => {
  const excess =
    Number(sourceStock) -
    Number(minimumStock);

  return (
    excess > 0 &&
    Number(requiredQuantity) > 0
  );
};

/* Calculate transferable quantity */
export const getTransferQuantity = (
  sourceStock,
  minimumStock,
  requiredQuantity
) => {
  const excess =
    Math.max(
      Number(sourceStock) -
        Number(minimumStock),
      0
    );

  return Math.min(
    excess,
    Number(requiredQuantity)
  );
};

export default {
  fetchTransfers,
  requestTransfer,
  changeTransferStatus,
  acceptTransfer,
  rejectTransfer,
  completeTransfer,
  canSuggestTransfer,
  getTransferQuantity,
};