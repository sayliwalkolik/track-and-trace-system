import axios from "axios";
const apiUrl = process.env.REACT_APP_API_URL;

export const getQuotations = async () => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/quotation/getQuotations`, {
      headers: {
        authorization: token,
      },
    });
    console.log(response,'res');
    
    if (response.status === 200) {
      return response.data.Quotations;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing Quotations service", error);
    return null;
  }
};

export const getQuotationsByVendor = async (vendorId) => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/quotation/getQuotationsByVendor`, {
      headers: {
        authorization: token,
      },
      params: { vendorId },
    });
    console.log(response,'res');
    
    if (response.status === 200) {
      return response.data.Quotations;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing Quotations service", error);
    return null;
  }
};

export const getQuotationsByRFQ = async (rfqId) => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/quotation/getQuotationsByRFQ`, {
      headers: {
        authorization: token,
      },
      params: { rfqId },
    });
    
    if (response.status === 200) {
      return response.data.Quotations;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing Quotations service", error);
    return null;
  }
};

export const getAllCSQs = async (rfqId) => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/quotation/getAllCSQs`, {
      headers: {
        authorization: token,
      },
    });
    
    if (response.status === 200) {
      return response.data.CSQs;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing Quotations service", error);
    return null;
  }
};

export const addNewQuotation = async (Quotation) => {
  try {
    console.log(Quotation,'sercq');
    
    const token = sessionStorage.getItem("token");
    // const quoteDate = Quotation?.quotationDate;
    // const quoteValidity = Quotation?.quotationValidity;
    // const newDate = new Date();
    const quote = {
      rfq_id: Quotation?.rfqId,
      totalAmount: Quotation?.totalEstimate,
      materialInfo :Quotation?.materialInfo,
      packaging_terms: Quotation?.terms?.packaging,
      insurance_terms: Quotation?.terms?.insurance, // Fixed spelling
      taxes: Quotation?.terms?.taxes, // Ensure this points to the correct property
      payment_terms: Quotation?.terms?.payment,
      income_terms: Quotation?.terms?.income,
      other_terms: Quotation?.terms?.others,
      vendor_id: Quotation?.vendorId,
      quotation_no: Quotation?.quotationNo, // Fixed date formatting
      quotation_date: Quotation?.quotationDate, // Fixed date formatting
      quotation_validity: Quotation?.quotationValidityDate, // Fixed date formatting
    };    

    const response = await axios.post(
      `${apiUrl}/quotation/addNewQuotation`,
      quote,
      {
        headers: {
          authorization: token,
        },
      }
    );

    console.log(response);

    if (response.status === 201) {
      return response.data;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing Quotations service", error);
    return null;
  }
};

export const getQuoteStatus = async (vendorId,role) => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.get(`${apiUrl}/quotation/getQuoteStatus`, {
      headers: {
        authorization: token,
      },
      params: { vendorId,role }
    }); 
    
    if (response.status === 200) {
      return response.data.RFQs;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error executing RFQ service", error);
    return null;
  }
};