import type { IHealthRes } from "./healthServiceInterfaces";

import * as types from "../../types/types";

import * as utils from "../../utils/utils";

const get = async (): Promise<IHealthRes> => {
  const response = await utils.api.apiFetch("/health", {
    method: types.common.HttpMethods.GET,
  });
  return response;
};

export const service = {
  get,
};
