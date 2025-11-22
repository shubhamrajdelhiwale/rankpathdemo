import { supabase } from "../supabaseClient";
import set1 from "../data/set1";

export const uploadSetToSupabase = async () => {
  try {
    // 1️⃣ Insert the main test entry
    const { data: test, error: testError } = await supabase
      .from("tests")
      .insert({
        title: set1.title,
        default_positive: set1.defaultPositiveMark,
        default_negative: set1.defaultNegativeMark,
        default_no_attempt: set1.defaultNoAttemptMark
      })
      .select()
      .single();

    if (testError) {
      console.error("TEST INSERT ERROR:", testError);
      return;
    }

    console.log("✔️ Test inserted:", test);

    // 2️⃣ Insert each section
    for (const sec of set1.sections) {
      const { data: section, error: sectionError } = await supabase
        .from("sections")
        .insert({
          test_id: test.id,
          title: sec.title,
          key: sec.key,
          positive_mark: sec.positiveMark,
          negative_mark: sec.negativeMark,
          no_attempt: sec.noAttemptMark
        })
        .select()
        .single();

      if (sectionError) {
        console.error("SECTION INSERT ERROR:", sectionError);
        continue;
      }

      console.log(`✔️ Section inserted: ${section.title}`);

      // 3️⃣ Insert all questions within this section
      for (const q of sec.questions) {
        await supabase.from("questions").insert({
          test_id: test.id,
          section_id: section.id,
          text: q.text,
          option_a: q.options[0],
          option_b: q.options[1],
          option_c: q.options[2],
          option_d: q.options[3],
          correct: q.correctAnswer
        });
      }

      console.log(`   ↳ Inserted ${sec.questions.length} questions in ${sec.title}`);
    }

    console.log("🎉 All Test Data Uploaded Successfully!");

  } catch (error) {
    console.error("UPLOAD FAILED:", error);
  }
};
