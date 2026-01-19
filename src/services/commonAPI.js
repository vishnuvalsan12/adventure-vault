import axios from "axios";

// This is a NAMED EXPORT
export const commonAPI = async (httpRequest, url, reqBody) => {
    const reqConfig = {
        method: httpRequest,
        url,
        data: reqBody,
        headers: { "Content-Type": "application/json" }
    };
    return await axios(reqConfig)
        .then((res) => res)
        .catch((err) => err);
};