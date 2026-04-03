import toast from "react-hot-toast";
import css from "./SearchBar.module.css";
import { Formik, Form, Field, type FormikHelpers } from "formik";
interface SearchBarProps {
   onSubmit: (query: string) => void;
}
interface FormValue {
   query: string;
}
const initialValues: FormValue = {
   query: "",
};
export default function SearchBar({ onSubmit }: SearchBarProps) {
   const handleSubmit = (
      values: FormValue,
      formikHelpers: FormikHelpers<FormValue>,
   ) => {
      if (!values.query.trim()) {
         toast.error("Please enter your search query.");
         return;
      }
      onSubmit(values.query);
      formikHelpers.resetForm();
   };

   return (
      <header className={css.header}>
         <div className={css.container}>
            <a
               className={css.link}
               href="https://www.themoviedb.org/"
               target="_blank"
               rel="noopener noreferrer"
            >
               Powered by TMDB
            </a>
            <Formik initialValues={initialValues} onSubmit={handleSubmit}>
               <Form className={css.form}>
                  <Field
                     className={css.input}
                     type="text"
                     name="query"
                     autoComplete="off"
                     placeholder="Search movies..."
                     autoFocus
                  />
                  <button className={css.button} type="submit">
                     Search
                  </button>
               </Form>
            </Formik>
         </div>
      </header>
   );
}
