import * as React from "react";
import CssBaseline from "@mui/material/CssBaseline";
import Grid from "@mui/material/GridLegacy";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Todo from "./component/Todo";
import { stringify, v4 as uuidv4 } from "uuid";
import Divider from "@mui/material/Divider";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import {
  useState,
  createContext,
  useReducer,
  useContext,
  useEffect,
  useMemo,
} from "react";
import { Description } from "@mui/icons-material";
import { contextsnakbar, SnackbarProvider } from "./context/ContextSnakbar";
import Mysnakbar from "./component/Mysnakbar";
import Reducer from "./Reducer/Reducer";
import { type } from "@testing-library/user-event/dist/type";
export default function TodosList() {
  // // بيانات ابتدائية
  // stata
  const [inputtitle, setitle] = useState("");
  const [inputdescription, setdescription] = useState("");
  const { ShowSnakbar } = useContext(contextsnakbar);
const saved = JSON.parse(localStorage.getItem("MyTodoList"));
const initialTodos = Array.isArray(saved)
  ? saved
  :  [
    { id: 1, title: "مهمه 1", description: "وصف المهمه 1", isComplete: false },
    { id: 2, title: "مهمه 2", description: "وصف المهمه 2", isComplete: false },
    { id: 3, title: "مهمه 3", description: "وصف المهمه 3", isComplete: false },
  ];

  const [todos2, settodos] = useState(initialTodos);
  const [todos, dispach] = useReducer(Reducer, initialTodos);
  useEffect(() => {
    localStorage.setItem("MyTodoList", JSON.stringify(todos));
  });
  // // arry
  const [displayTodoType, setDisplayTodoType] = useState("all");
  function changeDisplayTOdos(e) {
    setDisplayTodoType(e.target.value);
  }

  // usememo filter
  const completed = useMemo(() => {
    return todos.filter((e) => {
      return e.isComplete;
    });
  }, [todos]);
  // const completed = todos.filter((e) => {
  //   return e.isComplete;
  // });
  const notcompleted = useMemo(() => {
    return todos.filter((e) => {
      return !e.isComplete;
    });
  }, [todos]);
  // const notcompleted = todos.filter((e) => {
  //   return !e.isComplete;
  // });
  let todosRender = todos;
  if (displayTodoType === "completed") {
    todosRender = completed;
  } else if (displayTodoType === "notcompleted") {
    todosRender = notcompleted;
  } else {
    todosRender = todos;
  }
  // const [todos,settodos]=useState(initialTodos)
  // maping
  const list = todosRender.map((todo) => (
    <Todo
      key={todo.id}
      todo={todo}
      title={todo.title}
      description={todo.description}
      todoid={todo.id}
      handCheck={handCheckclick}
      handdelete={handDeletclik}
      handEdit={handEditclick}
    />
  ));

  // function handaddclick

  function handaddclick() {
    dispach({
      type: "add",
      payload: {
        title: inputtitle,
        description: inputdescription,
      },
    });
    setitle("");
    setdescription("");
  }
  // delt
  function handDeletclik(todoid) {
    dispach({
      type: "delete",
      payload: { todoid },
    });
    ShowSnakbar("تم الحذق بنجاح ");
  }
  //edit
  function handEditclick(todoid, newtitle, newdescription) {
    dispach({
      type: "edit",
      payload: {
        todoid,
        newtitle,
        newdescription,
      },
    });

    ShowSnakbar("تم الاضافه بنجاح");
  }
  // check
  function handCheckclick(todoid) {
    const check = todos.map((e) => {
      if (e.id === todoid) {
        e.isComplete = !e.isComplete;
      }
      return e; // باقي العناصر زي ما هي
    });
    settodos(check);
    ShowSnakbar("تم التعديل بنجاح");
  }

  return (
    <>
      <CssBaseline />
      <Container
        maxWidth="sm"
        style={{
          maxHeight: "80vh",
          overflow: "auto",
        }}
      >
        <Card sx={{ minWidth: 275 }}>
          <CardContent>
            <Typography
              gutterBottom
              sx={{ color: "text.secondary", fontSize: 20 }}
            >
              مهماتي
            </Typography>
            <Divider />

            {/* filter button */}
            <ToggleButtonGroup
              color="primary"
              exclusive
              aria-label="Platform"
              sx={{ marginTop: "30px", direction: "rtl" }}
              value={displayTodoType}
              onChange={changeDisplayTOdos}
            >
              <ToggleButton value="all">الكل</ToggleButton>
              <ToggleButton value="completed">المنجز</ToggleButton>
              <ToggleButton value="notcompleted">غير منجز</ToggleButton>
            </ToggleButtonGroup>

            {/* todo card */}
            {list}

            {/* button+input+submit */}
            <Box sx={{ flexGrow: 1, marginTop: "20px" }}>
              <Grid container spacing={2}>
                <Grid item xs={8}>
                  <TextField
                    id="outlined-basic"
                    label="عنوان المهمه"
                    variant="outlined"
                    style={{ width: "100%" }}
                    value={inputtitle}
                    onChange={(e) => {
                      setitle(e.target.value);
                    }}
                  />
                  <TextField
                    id="outlined-basic"
                    label="وصف المهمه"
                    variant="outlined"
                    style={{ width: "100%", marginTop: "5px" }}
                    value={inputdescription}
                    onChange={(e) => {
                      setdescription(e.target.value);
                    }}
                  />
                </Grid>

                <Grid item xs={4}>
                  <Button
                    variant="contained"
                    style={{
                      height: "100%",
                      fontWeight: "bold",
                      fontSize: "16px",
                      borderRadius: "8px",
                      cursor: "pointer",
                    }}
                    onClick={handaddclick}
                  >
                    إضافة مهمة
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </>
  );
}
