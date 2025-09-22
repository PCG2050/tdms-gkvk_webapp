import "./App.css";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import MainLayouts from "./Layouts/MainLayouts.jsx";
import EntriesDropDown from "./Components/EntriesDropDown.jsx";
// import { DropDownProvider } from "./Components/DropDownContext.jsx";
import HistoryPage from "./Layouts/HistoryPage.jsx";
import StepFieldsMap from "/src/Layouts/StepFieldsMap.jsx";
import LandingPage from "./Components/LandingPage.jsx";
import { UserProvider } from "./Components/UserNameContext.jsx";
import { LoginUserProvider } from "./Components/Authentication/LoginUserContext";

import AticMain from "./Components/ATIC/AticMain.jsx";
import FiuMain from "./Components/FIU/FiuMain.jsx";
import AsmMain from "./Components/ASM/AsmMain.jsx";
import DeuMain from "./Components/DEU/DeuMain.jsx";
import Login from "./Components/Authentication/Login.jsx";
import Other from "./Components/ATIC/Other.jsx";
import InfoSocialMediaService from "./Components/InfoSocialMediaService/InfoSocialMediaService.jsx";
import Ipr from "./Components/IPR/Ipr.jsx";
import Service from "./Components/Service/Service.jsx";
import NominationAndRewards from "./Components/NominationAndRewards/NominationAndRewards.jsx";
import SuccessStory from "./Components/SuccessStory/SuccessStory.jsx";
import Fiu from "./Components/FIU/Fiu.jsx";
import VisitorDetails from "./Components/ASM/VisitorDetails.jsx"
import { SelectedInstituteProvider } from './Layouts/SelectedInstituteContext';
// import HomePage from './Components/HomePage.jsx'

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [editData, setEditData] = useState(null);
  const [viewData, setViewData] = useState(null);
  useEffect(() => {
    if (location.state?.resetEdit) {
      setEditData(null); // ✅ clear stale edit data
    }
  }, [location.state]);

  const [records, setRecords] = useState({
    training: [],
    researchPublications: [],
    otherActivities: [],
    generalInfo: [],
    anyOtherActivities: [],
    infoSocialMedia: [],
    ipr: [],
    nomination: [],
    fiu: [],
    asm: [],
  });

  const handleAddOrUpdate = (type, data) => {
    setRecords((prev) => {
      const existingList = prev[type] || [];

      let normalizedData = { ...data };
      if (type === "researchPublications") {
        normalizedData.title = data.titleOfPublication;
      } else if (type === "otherActivities") {
        normalizedData.title = data.activityTitle;
      } else if (type === "nomination") {
        normalizedData.title = data.nominationType;
      }

      if (!editData) {
        normalizedData.status = "Pending";
        normalizedData.date = new Date().toLocaleString();
      }

      if (editData && editData.type === type) {
        normalizedData.date = new Date().toLocaleString();
        return {
          ...prev,
          [type]: existingList.map((item) =>
            item.id === editData.item.id
              ? { ...editData.item, ...normalizedData }
              : item
          ),
        };
      } else {
        return {
          ...prev,
          [type]: [...existingList, { id: Date.now(), ...normalizedData }],
        };
      }
    });
    setEditData(null);
  };

  const handleEdit = (type, id, redirectPath) => {
    const item = records[type].find((r) => r.id === id);
    setEditData({ type, item });
    navigate(redirectPath);
  };

  const handleDelete = (type, id) => {
    setRecords((prev) => ({
      ...prev,
      [type]: prev[type].filter((r) => r.id !== id),
    }));
  };

  const handleView = (type, id, redirectPath) => {
    const item = records[type].find((r) => r.id === id);
    setViewData({ type, item });
    navigate(redirectPath);
  };

  return (
    <>
      <LoginUserProvider>
        <UserProvider>
          <SelectedInstituteProvider>
            <Routes>
              {/* <Route
              path="/infoSocialMedia"
              element={<InfoSocialMediaService />}
            /> */}
              <Route path="/mainLayout" element={<MainLayouts />} />
              <Route path="/entry" element={<EntriesDropDown />} />
              <Route path="/" element={<Login />} />

              <Route path="/land" element={<LandingPage />} />

              <Route path="/deu" element={<DeuMain />} />
              <Route path="/atic" element={<AticMain />} />
              <Route path="/asmMain" element={<AsmMain />} />
              <Route path="/fiuMain" element={<FiuMain />} />

              <Route
                path="/fiu"
                element={
                  <Fiu
                    type="fiu"
                    redirectPath="fiu"
                  />
                }
              />

              <Route
                path="/asm"
                element={
                  <VisitorDetails
                    type="asm"
                    redirectPath="asm"
                  />
                }
              />

              <Route
                path="/createTraining"
                element={
                  <StepFieldsMap
                    onSubmit={(data) => handleAddOrUpdate("training", data)}
                    editData={
                      editData?.type === "training" ? editData.item : null
                    }
                    type="training"
                    redirectPath="training"
                  />
                }
              />
              <Route
                path="/trainingHistory"
                element={
                  <HistoryPage
                    data={records.training}
                    onEdit={(id) => handleEdit("training", id, "/createTraining")}
                    onDelete={(id) => handleDelete("training", id)}
                    redirectPath="training"
                  />
                }
              />

              {/* Research Publication */}
              <Route
                path="/createResearch"
                element={
                  <StepFieldsMap
                    onSubmit={(data) =>
                      handleAddOrUpdate("researchPublications", data)
                    }
                    editData={
                      editData?.type === "researchPublications"
                        ? editData.item
                        : null
                    }
                    type="researchPublication"
                    redirectPath="researchPublication"
                  />
                }
              />
              <Route
                path="/modifyResearch"
                element={
                  <HistoryPage
                    data={records.researchPublications}
                    onEdit={(id) =>
                      handleEdit("researchPublications", id, "/createResearch")
                    }
                    onDelete={(id) => handleDelete("researchPublications", id)}
                    redirectPath="researchPublication"
                  />
                }
              />

              {/* General Info */}
              {/* <Route
              path="/createGeneral"
              element={
                <StepFieldsMap
                  onSubmit={(data) => handleAddOrUpdate("generalInfo", data)}
                  editData={
                    editData?.type === "generalInfo" ? editData.item : null
                  }
                  type="generalInfo"
                  redirectPath="generalInfo"
                />
              }
            /> */}

              {/* Information/ Social Media Service */}
              <Route
                path="/createInfoSocialMedia"
                element={
                  <InfoSocialMediaService
                    formData={
                      editData?.type === "infoSocialMedia" ? editData.item : {}
                    }
                    onSubmit={(data) =>
                      handleAddOrUpdate("infoSocialMedia", data)
                    }
                  />
                }
              />

              <Route
                path="/infoSocialMediaHistory"
                element={
                  <HistoryPage
                    data={records.infoSocialMedia || []}
                    onEdit={(id) =>
                      handleEdit("infoSocialMedia", id, "/createInfoSocialMedia")
                    }
                    onDelete={(id) => handleDelete("infoSocialMedia", id)}
                  />
                }
              />

              {/* IPR */}
              <Route
                path="/ipr"
                element={
                  <Ipr
                    formData={editData?.type === "ipr" ? editData.item : {}}
                    onSubmit={(data) => handleAddOrUpdate("ipr", data)}
                  />
                }
              />

              <Route
                path="/iprHistory"
                element={
                  <HistoryPage
                    data={records.ipr || []}
                    onEdit={(id) => handleEdit("ipr", id, "/ipr")}
                    onDelete={(id) => handleDelete("ipr", id)}
                  />
                }
              />

              {/* Nomination */}

              {/*  Service */}
              <Route
                path="/createService"
                element={
                  <Service
                    formData={
                      editData?.type === "serviceType" ? editData.item : {}
                    }
                    onSubmit={(data) => handleAddOrUpdate("serviceType", data)}
                  />
                }
              />
              <Route
                path="/modifyService"
                element={
                  <HistoryPage
                    data={records.serviceType || []}
                    onEdit={(id) =>
                      handleEdit("serviceType", id, "/createService")
                    }
                    onDelete={(id) => handleDelete("serviceType", id)}
                  />
                }
              />

              <Route
                path="/nomination"
                element={
                  <NominationAndRewards
                    formData={
                      editData?.type === "nomination"
                        ? editData.item
                        : // viewData?.type === "nomination"
                        // ? viewData.item
                        {}
                    }
                    onSubmit={(data) => handleAddOrUpdate("nomination", data)}
                    // readOnly={!!viewData && viewData.type === "nomination"}
                    key={editData?.item?.id || "new"}
                  //  key={editData?.item?.id || viewData?.item?.id  || "new"}
                  />
                }
              />

              <Route
                path="/nominationHistory"
                element={
                  <HistoryPage
                    data={records.nomination || []}
                    onEdit={(id) => handleEdit("nomination", id, "/nomination")}
                    onDelete={(id) => handleDelete("nomination", id)}
                  // onView={(id) => handleView("nomination", id, "/nomination")}
                  />
                }
              />

              <Route
                path="/modifyService"
                element={
                  <HistoryPage
                    data={records.infoSocialMedia || []}
                    onEdit={(id) =>
                      handleEdit("serviceType", id, "/createService")
                    }
                    onDelete={(id) => handleDelete("serviceType", id)}
                  />
                }
              />

              <Route
                path="/createTraining"
                element={
                  <StepFieldsMap
                    onSubmit={(data) => handleAddOrUpdate("training", data)}
                    editData={
                      editData?.type === "training" ? editData.item : null
                    }
                    type="training"
                    redirectPath="training"
                  />
                }
              />
              <Route
                path="/trainingHistory"
                element={
                  <HistoryPage
                    data={records.training}
                    onEdit={(id) => handleEdit("training", id, "/createTraining")}
                    onDelete={(id) => handleDelete("training", id)}
                    redirectPath="training"
                  />
                }
              />

              {/* Other Activity */}
              <Route
                path="/createAnyActivity"
                element={
                  <Other
                    onSubmit={(data) =>
                      handleAddOrUpdate("anyOtherActivities", data)
                    }
                    editData={
                      editData?.type === "anyOtherActivities"
                        ? editData.item
                        : null
                    }
                    type="anyOtherActivities"
                    redirectPath="anyOtherActivities"
                  />
                }
              />

              <Route
                path="/modifyAnyActivity"
                element={
                  <HistoryPage
                    data={records.anyOtherActivities}
                    onEdit={(id) =>
                      handleEdit("anyOtherActivities", id, "/createAnyActivity")
                    }
                    onDelete={(id) => handleDelete("anyOtherActivities", id)}
                    redirectPath="anyOtherActivities"
                  />
                }
              />
              


              {/* Overall success story */}
              <Route
                path="/createSuccessStory"
                element={
                  <SuccessStory
                    formData={
                      editData?.type === "SuccessStoryType" ? editData.item : {}
                    }
                    onSubmit={(data) => handleAddOrUpdate("SuccessStoryType", data)}
                  />
                }
              />
              <Route
                path="/modifySuccessStory"
                element={
                  <HistoryPage
                    data={records.serviceType || []}
                    onEdit={(id) =>
                      handleEdit("SuccessStoryType", id, "/createSuccessStory")
                    }
                    onDelete={(id) => handleDelete("SuccessStoryType", id)}
                  />
                }
              />
            </Routes>

          </SelectedInstituteProvider>
        </UserProvider>
      </LoginUserProvider>
    </>
  );
}

export default App;
