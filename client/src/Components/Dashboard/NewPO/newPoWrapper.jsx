import NewPO from "./newPO";

const NewPOWrapper = ({ handleViewPO, handleAcknowledgement, handleNewMSP }) => {
  return (
    <NewPO
      handleViewPO={handleViewPO}
      handleAcknowledgement={handleAcknowledgement}
      handleNewMSP={handleNewMSP}
    />
  );
};

export { NewPOWrapper };
