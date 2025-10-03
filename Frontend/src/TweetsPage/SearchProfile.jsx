import React from "react";
import './Search.css'

export default function SearchC() {
      return(
        <>
           <div className="Search-Main">
            <div className="Search-Heading">
            <div class="form__group field">
  <input type="input" class="form__field" placeholder="Name" name="name" id='name' required />
  <label for="name" class="form__label">Name</label>
</div>
            </div>
           </div>
        </>
      )
}