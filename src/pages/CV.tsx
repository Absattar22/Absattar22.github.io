const CV = () => {
  const cvUrl = `${import.meta.env.BASE_URL}Zeyad_Abdel_sattar_cv.pdf`;
  return (
    <div className="min-h-screen bg-background">
      <iframe
        src={cvUrl}
        className="w-full h-screen"
        title="Zeyad Abdelsattar CV"
      />
    </div>
  );
};

export default CV;
