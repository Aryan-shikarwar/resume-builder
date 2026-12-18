import { FaCircle, FaEye, FaAngleLeft } from "react-icons/fa6";
import './Sidebar.css';


function PrevBtn({ showPreview, togglePreviewOn }) {
  return (
    <div className="prev-btn-div">
      <button type="button" className="preview-btn" onClick={togglePreviewOn}>
        { showPreview ? <FaAngleLeft></FaAngleLeft> : <FaEye></FaEye> }
      </button>
      <div className="sidebar-tooltip">{ showPreview ? 'Go Back' : 'Preview PDF & Download' }</div>
    </div>
  )
}

function Sidebar({ goToSection, toggleSideBySide, togglePreviewOn, showPreview, showLivePreview, currentIndex }) {
  return (
    <div className="sidebar">
      {/* { !showPreview && <LayoutController goToSection={goToSection} currentIndex={currentIndex}
        editMode={editMode} setEditMode={setEditMode} /> } */}
      {/* { !showPreview && <LiveBtn showLivePreview={showLivePreview} toggleSideBySide={toggleSideBySide} /> } */}
      <PrevBtn showPreview={showPreview} togglePreviewOn={togglePreviewOn} />
      {/* { !showPreview && <FillAndClear goToSection={goToSection}/> } */}
    </div>
  );
}

export default Sidebar;