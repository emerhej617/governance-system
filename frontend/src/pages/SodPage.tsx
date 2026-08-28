import {
  useEffect,
  useState,
  type FormEvent,
} from "react";

import {
  createSodConflict,
  getSodConflicts,
  type SodConflict,
} from "../services/sodService";

import "./SodPage.css";


type SodPageProps = {
  onBack: () => void;
};


type SodForm = {
  functionA: string;

  functionB: string;

  riskIfCombined: string;
};


const emptyForm: SodForm = {
  functionA: "",

  functionB: "",

  riskIfCombined: "",
};


function SodPage({
  onBack,
}: SodPageProps) {

  const [
    conflicts,
    setConflicts,
  ] = useState<SodConflict[]>([]);


  const [
    loading,
    setLoading,
  ] = useState(true);


  const [
    saving,
    setSaving,
  ] = useState(false);


  const [
    error,
    setError,
  ] = useState("");


  const [
    showAddForm,
    setShowAddForm,
  ] = useState(false);


  const [
    form,
    setForm,
  ] = useState<SodForm>(
    emptyForm
  );


  async function loadConflicts() {

    try {

      setLoading(true);

      setError("");


      const data =
        await getSodConflicts();


      setConflicts(data);

    } catch (err) {

      console.error(err);

      setError(
        "Unable to load SoD data."
      );

    } finally {

      setLoading(false);
    }
  }


  useEffect(() => {

    loadConflicts();

  }, []);


  function updateForm(
    field: keyof SodForm,
    value: string
  ) {

    setForm(
      (current) => ({
        ...current,

        [field]: value,
      })
    );
  }


  function openModal() {

    setError("");

    setForm(emptyForm);

    setShowAddForm(true);
  }


  function closeModal() {

    setShowAddForm(false);

    setForm(emptyForm);

    setError("");
  }


  async function handleSubmit(
    event:
      FormEvent<HTMLFormElement>
  ) {

    event.preventDefault();


    if (
      !form.functionA.trim()
    ) {

      setError(
        "Function A is required."
      );

      return;
    }


    if (
      !form.functionB.trim()
    ) {

      setError(
        "Function B is required."
      );

      return;
    }


    if (
      !form.riskIfCombined.trim()
    ) {

      setError(
        "Risk if Combined is required."
      );

      return;
    }


    try {

      setSaving(true);

      setError("");


      await createSodConflict({
        functionA:
          form.functionA.trim(),

        functionB:
          form.functionB.trim(),

        riskIfCombined:
          form.riskIfCombined.trim(),
      });


      setShowAddForm(false);

      setForm(emptyForm);


      await loadConflicts();

    } catch (err) {

      console.error(err);

      setError(
        "Unable to add the conflict."
      );

    } finally {

      setSaving(false);
    }
  }


  return (
    <div className="sod-page">

      <div className="sod-container">

        <button
          type="button"
          className="sod-back-button"
          onClick={onBack}
        >
          ← Back
        </button>


        <div className="sod-header">

          <div>

            <p className="sod-eyebrow">
              UARF
            </p>

            <h1>
              Segregation of Duties
              (SoD) Conflict Matrix
            </h1>

          </div>


          <button
            type="button"
            className="sod-add-button"
            onClick={openModal}
          >
            + Add Conflict
          </button>

        </div>


        {error &&
          !showAddForm && (
            <div className="sod-error">
              {error}
            </div>
          )}


        {loading ? (

          <div className="sod-message">
            Loading SoD matrix...
          </div>

        ) : (

          <div className="sod-table-card">

            <div className="sod-table-scroll">

              <table className="sod-table">

                <thead>

                  <tr>

                    <th>
                      Function A
                    </th>

                    <th>
                      Must Not Combine With
                      (Function B)
                    </th>

                    <th>
                      Risk if Combined
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {conflicts.length ===
                  0 ? (

                    <tr>

                      <td
                        colSpan={3}
                        className="sod-empty"
                      >
                        No conflicts found.
                      </td>

                    </tr>

                  ) : (

                    conflicts.map(
                      (conflict) => (

                        <tr
                          key={
                            conflict.sodConflictId
                          }
                        >

                          <td>
                            <strong>
                              {
                                conflict.functionA
                              }
                            </strong>
                          </td>


                          <td>
                            {
                              conflict.functionB
                            }
                          </td>


                          <td>
                            {
                              conflict.riskIfCombined
                            }
                          </td>

                        </tr>

                      )
                    )

                  )}

                </tbody>

              </table>

            </div>

          </div>

        )}

      </div>


      {showAddForm && (

        <div className="sod-modal-overlay">

          <div className="sod-modal">

            <div className="sod-modal-header">

              <div>

                <h2>
                  Add Conflict
                </h2>

                <p>
                  Add a new
                  Segregation of Duties
                  conflict.
                </p>

              </div>


              <button
                type="button"
                className="sod-close-button"
                onClick={closeModal}
              >
                ×
              </button>

            </div>


            <form
              className="sod-form"
              onSubmit={handleSubmit}
            >

              {error && (
                <div className="sod-error">
                  {error}
                </div>
              )}


              <div className="sod-form-group">

                <label>
                  Function A *
                </label>

                <input
                  type="text"
                  value={
                    form.functionA
                  }
                  onChange={(event) =>
                    updateForm(
                      "functionA",
                      event.target.value
                    )
                  }
                  placeholder="Enter Function A"
                />

              </div>


              <div className="sod-form-group">

                <label>
                  Must Not Combine With
                  (Function B) *
                </label>

                <input
                  type="text"
                  value={
                    form.functionB
                  }
                  onChange={(event) =>
                    updateForm(
                      "functionB",
                      event.target.value
                    )
                  }
                  placeholder="Enter Function B"
                />

              </div>


              <div className="sod-form-group">

                <label>
                  Risk if Combined *
                </label>

                <textarea
                  value={
                    form.riskIfCombined
                  }
                  onChange={(event) =>
                    updateForm(
                      "riskIfCombined",
                      event.target.value
                    )
                  }
                  placeholder="Describe the risk"
                />

              </div>


              <div className="sod-form-actions">

                <button
                  type="button"
                  className="sod-cancel-button"
                  onClick={closeModal}
                >
                  Cancel
                </button>


                <button
                  type="submit"
                  className="sod-save-button"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : "Add Conflict"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}


export default SodPage;